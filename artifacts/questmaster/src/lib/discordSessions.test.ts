import { describe, expect, test } from "bun:test";
import { buildDiscordSessionDraft, campaignJoinUrl, canCancelDiscordSession, discordStatusBadge, parisLocalToUtc } from "./discordSessions";

const NOW = new Date("2027-01-10T12:00:00Z");
const form = (over = {}) => ({ game: "Glyphes", startsAt: "2027-01-15T20:30", maxPlayers: "", description: "", serverCode: "", ...over });

describe("Discord session planning", () => {
  test("the date field is read as Paris time and stored in UTC (winter and summer)", () => {
    expect(parisLocalToUtc("2027-01-15T20:30")?.toISOString()).toBe("2027-01-15T19:30:00.000Z");
    expect(parisLocalToUtc("2027-07-15T20:30")?.toISOString()).toBe("2027-07-15T18:30:00.000Z");
  });
  test("a past date is refused", () => {
    expect(buildDiscordSessionDraft(form({ startsAt: "2027-01-10T12:30" }), NOW)).toHaveProperty("error");
    expect(buildDiscordSessionDraft(form({ startsAt: "2027-01-10T13:30" }), NOW)).toHaveProperty("draft");
  });
  test("the game is required and limited to 100 characters", () => {
    expect(buildDiscordSessionDraft(form({ game: "  " }), NOW)).toHaveProperty("error");
    expect(buildDiscordSessionDraft(form({ game: "x".repeat(101) }), NOW)).toHaveProperty("error");
  });
  test("seats are optional and between 1 and 50", () => {
    expect(buildDiscordSessionDraft(form(), NOW)).toMatchObject({ draft: { max_players: null } });
    expect(buildDiscordSessionDraft(form({ maxPlayers: "50" }), NOW)).toMatchObject({ draft: { max_players: 50 } });
    expect(buildDiscordSessionDraft(form({ maxPlayers: "0" }), NOW)).toHaveProperty("error");
    expect(buildDiscordSessionDraft(form({ maxPlayers: "51" }), NOW)).toHaveProperty("error");
  });
  test("the description is limited to 1000 characters", () => {
    expect(buildDiscordSessionDraft(form({ description: "x".repeat(1001) }), NOW)).toHaveProperty("error");
  });
  test("the partner server code is optional, trimmed and limited to 100 characters", () => {
    expect(buildDiscordSessionDraft(form(), NOW)).toMatchObject({ draft: { discord_server_code: null } });
    expect(buildDiscordSessionDraft(form({ serverCode: "   " }), NOW)).toMatchObject({ draft: { discord_server_code: null } });
    expect(buildDiscordSessionDraft(form({ serverCode: "  AETH-123  " }), NOW)).toMatchObject({ draft: { discord_server_code: "AETH-123" } });
    expect(buildDiscordSessionDraft(form({ serverCode: "x".repeat(100) }), NOW)).toHaveProperty("draft");
    expect(buildDiscordSessionDraft(form({ serverCode: "x".repeat(101) }), NOW)).toHaveProperty("error");
  });
  test("only pending or announced sessions can be cancelled", () => {
    expect(["pending", "announced"].every(canCancelDiscordSession)).toBe(true);
    expect(["processing", "cancel_requested", "cancelled", "deleted", "finished", "error"].some(canCancelDiscordSession)).toBe(false);
  });
  test("status labels and campaign link", () => {
    expect(discordStatusBadge("processing").label).toBe("En attente d'annonce");
    expect(discordStatusBadge("deleted").label).toBe("Annulée");
    expect(campaignJoinUrl("abc")).toBe("https://aetheriavtt.com/campaigns/abc");
  });
});
