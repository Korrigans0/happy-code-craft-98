import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, ExternalLink, Loader2, MessagesSquare, Users, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useRealtimeChannel } from "@/hooks/useRealtimeChannel";
import { profilesApi } from "@/lib/api";
import { toFriendlyMessage } from "@/lib/friendly-errors";
import { toast } from "@/hooks/use-toast";
import { readStorage, removeStorage, writeStorage } from "@/lib/safeStorage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  buildDiscordSessionDraft, campaignJoinUrl, canCancelDiscordSession, discordStatusBadge, formatParisDateTime,
  DISCORD_DESCRIPTION_MAX_LENGTH, DISCORD_GAME_MAX_LENGTH, DISCORD_MAX_PLAYERS, DISCORD_MIN_PLAYERS,
  DISCORD_ORGANIZER_MAX_LENGTH, DISCORD_SERVER_CODE_MAX_LENGTH, DISCORD_SERVER_CODE_STORAGE_KEY, type DiscordSession, type DiscordSessionForm, type DiscordStatusTone,
} from "@/lib/discordSessions";

const TABLE = "discord_sessions";
// The app-side generated types predate this table; rows are typed by DiscordSession.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const discordTable = () => (supabase as any).from(TABLE);
const LIST_COLUMNS = "id, campaign_id, game, starts_at, max_players, description, status, discord_url, error_message, discord_server_code";
const LIST_LIMIT = 50;

const TONE_CLASSES: Record<DiscordStatusTone, string> = {
  waiting: "border-primary/40 bg-primary/10 text-primary",
  success: "border-green-500/40 bg-green-500/15 text-green-400",
  muted: "border-border bg-muted text-muted-foreground",
  danger: "border-destructive/50 bg-destructive/10 text-destructive",
};

interface DiscordSessionsProps {
  campaignId: string;
  campaignTitle: string;
}

const emptyForm = (game: string): DiscordSessionForm => ({
  game, startsAt: "", maxPlayers: "", description: "",
  serverCode: (readStorage(DISCORD_SERVER_CODE_STORAGE_KEY) ?? "").slice(0, DISCORD_SERVER_CODE_MAX_LENGTH),
});

/** GM-only: plan sessions announced on Discord by the external bot. */
const DiscordSessions = ({ campaignId, campaignTitle }: DiscordSessionsProps) => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const queryKey = ["discordSessions", campaignId];
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<DiscordSessionForm>(emptyForm(campaignTitle));
  const [formError, setFormError] = useState<string | null>(null);
  const [toCancel, setToCancel] = useState<DiscordSession | null>(null);

  useEffect(() => {
    if (open) {
      setForm(emptyForm(campaignTitle.slice(0, DISCORD_GAME_MAX_LENGTH)));
      setFormError(null);
    }
  }, [open, campaignTitle]);

  const { data: sessions = [], isLoading, isError } = useQuery({
    queryKey,
    queryFn: async (): Promise<DiscordSession[]> => {
      const { data, error } = await discordTable()
        .select(LIST_COLUMNS).eq("campaign_id", campaignId)
        .order("starts_at", { ascending: true }).order("id", { ascending: true }).limit(LIST_LIMIT);
      if (error) throw error;
      // The partner code is reduced to a flag so it never reaches the rendered list.
      return ((data ?? []) as Array<Omit<DiscordSession, "has_partner_server"> & { discord_server_code: string | null }>)
        .map(({ discord_server_code, ...row }) => ({ ...row, has_partner_server: !!discord_server_code }));
    },
  });

  useRealtimeChannel({
    channelName: `campaign:${campaignId}:discord-sessions`,
    subscriptions: [
      { table: TABLE, event: "INSERT", filter: `campaign_id=eq.${campaignId}`, onChange: () => queryClient.invalidateQueries({ queryKey }) },
      { table: TABLE, event: "UPDATE", filter: `campaign_id=eq.${campaignId}`, onChange: () => queryClient.invalidateQueries({ queryKey }) },
    ],
  });

  const planMutation = useMutation({
    mutationFn: async () => {
      const result = buildDiscordSessionDraft(form);
      if ("error" in result) throw new Error(result.error);
      const profile = await profilesApi.getMe().catch(() => null);
      const organizer = (profile?.display_name || user?.display_name || "MJ").slice(0, DISCORD_ORGANIZER_MAX_LENGTH);
      const { error } = await discordTable().insert({
        ...result.draft,
        campaign_id: campaignId,
        join_url: campaignJoinUrl(campaignId),
        organizer_name: organizer,
      });
      if (error) throw error;
      const code = result.draft.discord_server_code;
      if (code) writeStorage(DISCORD_SERVER_CODE_STORAGE_KEY, code);
      else removeStorage(DISCORD_SERVER_CODE_STORAGE_KEY);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      setOpen(false);
      toast({ title: "Session planifiée", description: "Elle sera annoncée sur Discord dans quelques instants." });
    },
    onError: (e: unknown) => {
      const message = toFriendlyMessage(e);
      setFormError(message);
      toast({ title: "Session non planifiée", description: message, variant: "destructive" });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (session: DiscordSession) => {
      const { data, error } = await discordTable()
        .update({ status: "cancel_requested" })
        .eq("id", session.id).in("status", ["pending", "announced"]).select("id");
      if (error) throw error;
      if (!data?.length) throw new Error("Cette session ne peut plus être annulée.");
    },
    onSuccess: () => toast({ title: "Annulation demandée", description: "L'annonce Discord va être retirée." }),
    onError: (e: unknown) => toast({ title: "Annulation impossible", description: toFriendlyMessage(e), variant: "destructive" }),
    onSettled: () => {
      setToCancel(null);
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const setField = (field: keyof DiscordSessionForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <section aria-labelledby="discord-sessions-title" className="rounded-lg border border-border bg-gradient-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="discord-sessions-title" className="flex items-center gap-2 text-base font-semibold text-foreground">
            <MessagesSquare className="h-4 w-4 text-primary" /> Sessions Discord
          </h3>
          <p className="text-xs text-muted-foreground">Annonce, fil de discussion et rappels envoyés sur Discord.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <CalendarClock className="mr-2 h-4 w-4" /> Planifier une session Discord
        </Button>
      </div>

      <div className="mt-3 space-y-2">
        {isLoading ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Chargement…</p>
        ) : isError ? (
          <p className="text-sm text-destructive">Impossible de charger les sessions Discord. Réessayez dans un instant.</p>
        ) : sessions.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucune session Discord planifiée.</p>
        ) : (
          sessions.map((session) => {
            const badge = discordStatusBadge(session.status);
            const badgeNode = <Badge variant="outline" className={`text-xs ${TONE_CLASSES[badge.tone]}`}>{badge.label}</Badge>;
            return (
              <div key={session.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/60 bg-background/40 p-3">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                    <span className="min-w-0 truncate">{session.game}</span>
                    {session.has_partner_server && (
                      <Badge variant="outline" className="shrink-0 border-accent/40 bg-accent/10 text-[10px] text-foreground">Serveur partenaire</Badge>
                    )}
                  </p>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><CalendarClock className="h-3 w-3" />{formatParisDateTime(session.starts_at)} (heure de Paris)</span>
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" />{session.max_players ? `${session.max_players} place${session.max_players > 1 ? "s" : ""}` : "Places libres"}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {session.status === "error" && session.error_message ? (
                    <Tooltip>
                      <TooltipTrigger asChild><button type="button" className="cursor-help">{badgeNode}</button></TooltipTrigger>
                      <TooltipContent className="max-w-xs">{session.error_message}</TooltipContent>
                    </Tooltip>
                  ) : badgeNode}
                  {session.status === "announced" && session.discord_url?.startsWith("https://") && (
                    <a href={session.discord_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary underline-offset-2 hover:underline">
                      Voir sur Discord <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {canCancelDiscordSession(session.status) && (
                    <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive" onClick={() => setToCancel(session)}>
                      <X className="mr-1 h-3 w-3" /> Annuler
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Planifier une session Discord</DialogTitle>
            <DialogDescription>La session sera annoncée sur Discord avec un lien vers cette campagne.</DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const result = buildDiscordSessionDraft(form);
              if ("error" in result) { setFormError(result.error); return; }
              setFormError(null);
              planMutation.mutate();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="discord-game">Jeu</Label>
              <Input id="discord-game" value={form.game} onChange={setField("game")} maxLength={DISCORD_GAME_MAX_LENGTH} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="discord-starts-at">Date et heure (heure de Paris)</Label>
              <Input id="discord-starts-at" type="datetime-local" value={form.startsAt} onChange={setField("startsAt")} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="discord-max-players">Nombre de places (optionnel)</Label>
              <Input id="discord-max-players" type="number" inputMode="numeric" min={DISCORD_MIN_PLAYERS} max={DISCORD_MAX_PLAYERS} value={form.maxPlayers} onChange={setField("maxPlayers")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="discord-description">Description (optionnelle)</Label>
              <Textarea id="discord-description" rows={3} value={form.description} onChange={setField("description")} maxLength={DISCORD_DESCRIPTION_MAX_LENGTH} />
              <p className="text-right text-xs text-muted-foreground">{form.description.length} / {DISCORD_DESCRIPTION_MAX_LENGTH}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="discord-server-code">Code serveur Discord (optionnel)</Label>
              <Input
                id="discord-server-code" value={form.serverCode} onChange={setField("serverCode")}
                maxLength={DISCORD_SERVER_CODE_MAX_LENGTH} autoComplete="off" spellCheck={false}
                aria-describedby="discord-server-code-help"
              />
              <p id="discord-server-code-help" className="text-xs text-muted-foreground">
                Laisse vide pour utiliser le serveur Discord par défaut d'Aetheria. Pour envoyer l'annonce sur un autre serveur, demande à un admin de ce serveur de taper la commande /config avec l'option code_aetheria, puis colle ici le code qu'il reçoit.
              </p>
            </div>
            {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
              <Button type="submit" variant="gold" disabled={planMutation.isPending}>
                {planMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Planifier
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toCancel} onOpenChange={(o) => !o && setToCancel(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Annuler cette session Discord ?</AlertDialogTitle>
            <AlertDialogDescription>
              {toCancel && `« ${toCancel.game} » du ${formatParisDateTime(toCancel.starts_at)} sera retirée de Discord.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Garder la session</AlertDialogCancel>
            <AlertDialogAction disabled={cancelMutation.isPending} onClick={(e) => { e.preventDefault(); if (toCancel) cancelMutation.mutate(toCancel); }}>
              Annuler la session
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
};

export default DiscordSessions;
