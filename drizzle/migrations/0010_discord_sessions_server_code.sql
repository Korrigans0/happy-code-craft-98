ALTER TABLE public.discord_sessions
  ADD COLUMN discord_server_code text
  CHECK (discord_server_code IS NULL OR char_length(discord_server_code) <= 100);