CREATE TABLE public.discord_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
  created_by uuid NOT NULL DEFAULT auth.uid(),
  game text NOT NULL CHECK (char_length(game) BETWEEN 1 AND 100),
  starts_at timestamptz NOT NULL,
  max_players integer CHECK (max_players BETWEEN 1 AND 50),
  description text CHECK (char_length(description) <= 1000),
  join_url text CHECK (join_url IS NULL OR join_url ~ '^https://'),
  organizer_name text CHECK (char_length(organizer_name) <= 80),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','processing','announced','cancel_requested','cancelled','deleted','finished','error')),
  discord_url text,
  discord_message_id text,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX discord_sessions_status_idx ON public.discord_sessions (status);
CREATE INDEX discord_sessions_campaign_idx ON public.discord_sessions (campaign_id, starts_at);
CREATE INDEX discord_sessions_created_by_idx ON public.discord_sessions (created_by);

GRANT SELECT, INSERT, UPDATE ON public.discord_sessions TO authenticated;
GRANT ALL ON public.discord_sessions TO service_role;

ALTER TABLE public.discord_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "GMs read their campaign discord sessions" ON public.discord_sessions
  FOR SELECT TO authenticated
  USING (campaign_id IN (SELECT m.campaign_id FROM public.campaign_members m
                         WHERE m.user_id = (SELECT auth.uid()) AND m.role = 'gm'));

CREATE POLICY "GMs plan a discord session" ON public.discord_sessions
  FOR INSERT TO authenticated
  WITH CHECK (
    created_by = (SELECT auth.uid())
    AND status = 'pending'
    AND discord_url IS NULL AND discord_message_id IS NULL AND error_message IS NULL
    AND campaign_id IN (SELECT m.campaign_id FROM public.campaign_members m
                        WHERE m.user_id = (SELECT auth.uid()) AND m.role = 'gm')
  );

CREATE POLICY "GMs request a discord session cancellation" ON public.discord_sessions
  FOR UPDATE TO authenticated
  USING (
    status IN ('pending','announced')
    AND campaign_id IN (SELECT m.campaign_id FROM public.campaign_members m
                        WHERE m.user_id = (SELECT auth.uid()) AND m.role = 'gm')
  )
  WITH CHECK (status = 'cancel_requested');

-- Signed-in users may only plan future sessions and change the status;
-- every other column belongs to the announcing bot (service role).
CREATE OR REPLACE FUNCTION public.guard_discord_session_write()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN NEW.updated_at := now(); END IF;
  IF auth.uid() IS NULL THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    IF NEW.starts_at <= now() THEN
      RAISE EXCEPTION 'DISCORD_SESSION_PAST: La date de la session doit être dans le futur.' USING ERRCODE = 'check_violation';
    END IF;
    RETURN NEW;
  END IF;
  IF (to_jsonb(NEW) - 'status' - 'updated_at') IS DISTINCT FROM (to_jsonb(OLD) - 'status' - 'updated_at') THEN
    RAISE EXCEPTION 'DISCORD_SESSION_LOCKED: Seule l''annulation est possible.' USING ERRCODE = 'insufficient_privilege';
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_guard_discord_session_write
  BEFORE INSERT OR UPDATE ON public.discord_sessions
  FOR EACH ROW EXECUTE FUNCTION public.guard_discord_session_write();

ALTER PUBLICATION supabase_realtime ADD TABLE public.discord_sessions;