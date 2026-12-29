import { createClient } from 'npm:@supabase/supabase-js@2';

const origins = new Set(['https://solusitemedia.co.za', 'https://www.solusitemedia.co.za']);
const events = new Set(['whatsapp_tap', 'scroll_25', 'scroll_50', 'scroll_75', 'scroll_100']);

// Anonymous counts for /websites. Stores the event name and the time, nothing about the visitor.
Deno.serve(async (request) => {
  const origin = request.headers.get('origin') ?? '';
  const headers = { 'Access-Control-Allow-Origin': origins.has(origin) ? origin : 'https://solusitemedia.co.za', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' };
  const reply = (status: number) => new Response(null, { status, headers });
  if (!origins.has(origin)) return reply(403);
  if (request.method === 'OPTIONS') return reply(204);
  if (request.method !== 'POST') return reply(405);
  try {
    const text = await request.text();
    if (text.length > 100) return reply(413);
    const event = JSON.parse(text)?.event;
    if (typeof event !== 'string' || !events.has(event)) return reply(400);
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return reply(503);
    const { error } = await createClient(url, key).from('websites_page_counts').insert({ event });
    return reply(error ? 500 : 204);
  } catch { return reply(400); }
});
