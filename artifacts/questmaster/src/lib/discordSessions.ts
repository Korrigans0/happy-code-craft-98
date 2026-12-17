// Discord session planning: pure helpers shared by the GM dialog and its tests.
// The announcing bot lives outside this project and only reads the table.

export const DISCORD_SESSION_TIMEZONE = "Europe/Paris";
export const DISCORD_GAME_MAX_LENGTH = 100;
export const DISCORD_DESCRIPTION_MAX_LENGTH = 1000;
export const DISCORD_ORGANIZER_MAX_LENGTH = 80;
export const DISCORD_SERVER_CODE_MAX_LENGTH = 100;
/** Remembers the last partner server code typed on this device. */
export const DISCORD_SERVER_CODE_STORAGE_KEY = "aetheria:discord-server-code";
export const DISCORD_MIN_PLAYERS = 1;
export const DISCORD_MAX_PLAYERS = 50;
/** Public address announced on Discord, never a preview address. */
export const PUBLIC_SITE_URL = "https://aetheriavtt.com";

export type DiscordSessionStatus =
  | "pending" | "processing" | "announced" | "cancel_requested"
  | "cancelled" | "deleted" | "finished" | "error";

export interface DiscordSession {
  id: string;
  campaign_id: string;
  game: string;
  starts_at: string;
  max_players: number | null;
  description: string | null;
  status: DiscordSessionStatus;
  discord_url: string | null;
  error_message: string | null;
  /** True when the announcement targets a partner server; the code itself is never kept in the UI. */
  has_partner_server: boolean;
}

export type DiscordStatusTone = "waiting" | "success" | "muted" | "danger";

const STATUS_BADGES: Record<DiscordSessionStatus, { label: string; tone: DiscordStatusTone }> = {
  pending: { label: "En attente d'annonce", tone: "waiting" },
  processing: { label: "En attente d'annonce", tone: "waiting" },
  announced: { label: "Annoncée", tone: "success" },
  cancel_requested: { label: "Annulation en cours", tone: "waiting" },
  cancelled: { label: "Annulée", tone: "muted" },
  deleted: { label: "Annulée", tone: "muted" },
  finished: { label: "Terminée", tone: "muted" },
  error: { label: "Erreur", tone: "danger" },
};

export const discordStatusBadge = (status: string) =>
  STATUS_BADGES[status as DiscordSessionStatus] ?? { label: status, tone: "muted" as const };

export const canCancelDiscordSession = (status: string) => status === "pending" || status === "announced";

export const campaignJoinUrl = (campaignId: string) => `${PUBLIC_SITE_URL}/campaigns/${campaignId}`;

// Minutes Paris is ahead of UTC at the given instant.
function parisOffsetMinutes(instant: Date): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: DISCORD_SESSION_TIMEZONE, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(instant);
  const n = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute"), n("second"));
  return Math.round((asUtc - instant.getTime()) / 60000);
}

/** Reads a "YYYY-MM-DDTHH:mm" field value as Paris wall-clock time. */
export function parisLocalToUtc(local: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(local ?? "");
  if (!m) return null;
  const wall = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  if (Number.isNaN(wall)) return null;
  // Two passes settle the offset around daylight-saving changes.
  let utc = wall - parisOffsetMinutes(new Date(wall)) * 60000;
  utc = wall - parisOffsetMinutes(new Date(utc)) * 60000;
  return new Date(utc);
}

export const formatParisDateTime = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", {
    timeZone: DISCORD_SESSION_TIMEZONE, weekday: "short", day: "numeric", month: "short",
    year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(iso));

export interface DiscordSessionForm {
  game: string;
  startsAt: string;
  maxPlayers: string;
  description: string;
  serverCode: string;
}

export interface DiscordSessionDraft {
  game: string;
  starts_at: string;
  max_players: number | null;
  description: string | null;
  discord_server_code: string | null;
}

/** Validates the dialog; returns the row to insert or the message to show. */
export function buildDiscordSessionDraft(
  form: DiscordSessionForm, now: Date = new Date(),
): { draft: DiscordSessionDraft } | { error: string } {
  const game = form.game.trim();
  if (!game) return { error: "Indiquez le jeu." };
  if (game.length > DISCORD_GAME_MAX_LENGTH) return { error: `Le jeu ne peut pas dépasser ${DISCORD_GAME_MAX_LENGTH} caractères.` };
  const start = parisLocalToUtc(form.startsAt);
  if (!start) return { error: "Indiquez la date et l'heure de la session." };
  if (start.getTime() <= now.getTime()) return { error: "La date de la session doit être dans le futur." };
  let maxPlayers: number | null = null;
  if (form.maxPlayers.trim() !== "") {
    maxPlayers = Number(form.maxPlayers);
    if (!Number.isInteger(maxPlayers) || maxPlayers < DISCORD_MIN_PLAYERS || maxPlayers > DISCORD_MAX_PLAYERS) {
      return { error: `Le nombre de places doit être compris entre ${DISCORD_MIN_PLAYERS} et ${DISCORD_MAX_PLAYERS}.` };
    }
  }
  const description = form.description.trim();
  if (description.length > DISCORD_DESCRIPTION_MAX_LENGTH) {
    return { error: `La description ne peut pas dépasser ${DISCORD_DESCRIPTION_MAX_LENGTH} caractères.` };
  }
  const serverCode = form.serverCode.trim();
  if (serverCode.length > DISCORD_SERVER_CODE_MAX_LENGTH) {
    return { error: `Le code serveur Discord ne peut pas dépasser ${DISCORD_SERVER_CODE_MAX_LENGTH} caractères.` };
  }
  return {
    draft: {
      game, starts_at: start.toISOString(), max_players: maxPlayers,
      description: description || null, discord_server_code: serverCode || null,
    },
  };
}
