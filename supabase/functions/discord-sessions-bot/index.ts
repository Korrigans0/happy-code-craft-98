// Dedicated access for the external Discord bot: lists the sessions planned by
// GMs and records what the bot did with them (announced, cancelled, error…).
// The caller is verified with the shared DISCORD_BOT_TOKEN secret; the service
// role key never leaves this function.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { z } from 'npm:zod@3'
import { clientIp, HOUR, withinRateLimits } from '../_shared/rate-limit.ts'

const STATUSES = ['pending', 'processing', 'announced', 'cancel_requested', 'cancelled', 'deleted', 'finished', 'error'] as const
const DEFAULT_LIST_STATUSES = ['pending', 'cancel_requested']
const MAX_LIST = 100
const MAX_FAILED_AUTH_PER_HOUR = 20
const COLUMNS =
  'id, campaign_id, game, starts_at, max_players, description, join_url, organizer_name, status, discord_server_code, discord_url, discord_message_id, error_message, created_at, updated_at'

const UpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(STATUSES),
  expected_status: z.enum(STATUSES).optional(),
  discord_url: z.string().url().startsWith('https://').max(500).nullable().optional(),
  discord_message_id: z.string().min(1).max(64).nullable().optional(),
  error_message: z.string().max(500).nullable().optional(),
}).strict()

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

// Compares digests so the comparison time does not depend on the token.
async function sameToken(given: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder()
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(given)),
    crypto.subtle.digest('SHA-256', enc.encode(expected)),
  ])
  const x = new Uint8Array(a), y = new Uint8Array(b)
  let diff = 0
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i]
  return diff === 0
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const expected = Deno.env.get('DISCORD_BOT_TOKEN')
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!expected || !supabaseUrl || !serviceKey) return json({ error: 'not_configured' }, 503)

  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '').trim()
  if (!given || !(await sameToken(given, expected))) {
    // Only refused calls are counted, so the bot's own polling is never throttled.
    const allowed = await withinRateLimits([
      { bucket: `discord-bot:auth-fail:${clientIp(req)}`, max: MAX_FAILED_AUTH_PER_HOUR, windowSeconds: HOUR },
    ])
    return json({ error: allowed ? 'unauthorized' : 'rate_limited' }, allowed ? 401 : 429)
  }

  const admin = createClient(supabaseUrl, serviceKey)

  if (req.method === 'GET') {
    const url = new URL(req.url)
    const statuses = (url.searchParams.get('status') ?? DEFAULT_LIST_STATUSES.join(','))
      .split(',').map((s) => s.trim()).filter(Boolean)
    if (!statuses.length || statuses.some((s) => !(STATUSES as readonly string[]).includes(s))) {
      return json({ error: 'invalid_status', allowed: STATUSES }, 400)
    }
    const limitParam = Number(url.searchParams.get('limit') ?? MAX_LIST)
    if (!Number.isInteger(limitParam) || limitParam < 1) return json({ error: 'invalid_limit' }, 400)
    const { data, error } = await admin.from('discord_sessions').select(COLUMNS)
      .in('status', statuses).order('starts_at', { ascending: true }).order('id', { ascending: true })
      .limit(Math.min(limitParam, MAX_LIST))
    if (error) {
      console.error('discord-sessions-bot list failed', { code: error.code })
      return json({ error: 'server_error' }, 500)
    }
    return json({ sessions: data ?? [] })
  }

  if (req.method === 'POST' || req.method === 'PATCH') {
    let raw: unknown
    try { raw = await req.json() } catch { return json({ error: 'invalid_json' }, 400) }
    const parsed = UpdateSchema.safeParse(raw)
    if (!parsed.success) return json({ error: 'invalid_body', fields: parsed.error.flatten().fieldErrors }, 400)
    const { id, expected_status, ...changes } = parsed.data

    let query = admin.from('discord_sessions').update(changes).eq('id', id)
    // Compare-and-set: lets the bot claim a session exactly once.
    if (expected_status) query = query.eq('status', expected_status)
    const { data, error } = await query.select(COLUMNS)
    if (error) {
      console.error('discord-sessions-bot update failed', { code: error.code })
      return json({ error: 'server_error' }, 500)
    }
    if (!data?.length) return json({ error: expected_status ? 'conflict_or_not_found' : 'not_found' }, expected_status ? 409 : 404)
    return json({ session: data[0] })
  }

  return json({ error: 'method_not_allowed' }, 405)
})
