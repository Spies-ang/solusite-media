import { createClient } from 'npm:@supabase/supabase-js@2';
import { enquirySchema } from '../_shared/enquiry-schema.ts';

const origins = new Set(['https://solusitemedia.co.za', 'https://www.solusitemedia.co.za', 'https://solusite-media.lovable.app', 'https://id-preview--9c2b6797-a2bf-4355-80e8-3faac35124f0.lovable.app', 'http://localhost:8080']);
Deno.serve(async (request) => {
  const origin = request.headers.get('origin') ?? '';
  const allowed = origins.has(origin) || /^https:\/\/9c2b6797-a2bf-4355-80e8-3faac35124f0(?:--[a-z0-9-]+)?\.lovableproject\.com$/.test(origin);
  const headers = { 'Access-Control-Allow-Origin': allowed ? origin : 'https://solusitemedia.co.za', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Vary': 'Origin' };
  const reply = (body: unknown, status = 200) => Response.json(body, { status, headers });
  if (origin && !allowed) return reply({ error: 'Origin not allowed.' }, 403);
  if (request.method === 'OPTIONS') return new Response(null, { headers });
  if (request.method !== 'POST') return reply({ error: 'Method not allowed.' }, 405);
  try {
    const text = await request.text();
    if (text.length > 12000) return reply({ error: 'Enquiry is too long.' }, 413);
    const raw = JSON.parse(text);
    if (raw.website) return reply({ error: 'Unable to submit.' }, 400);
    delete raw.website;
    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) return reply({ error: 'Please check your enquiry details.' }, 400);
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return reply({ error: 'Enquiries are temporarily unavailable.' }, 503);
    const client = createClient(url, key);
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key + ip));
    const rateKey = Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
    const { data: permitted, error: rateError } = await client.rpc('allow_enquiry', { rate_key: rateKey });
    if (rateError) return reply({ error: 'Please try again later.' }, 503);
    if (!permitted) return reply({ error: 'Too many enquiries. Please try again in an hour, or contact us directly.' }, 429);
    const { error } = await client.from('contact_submissions').insert(parsed.data);
    if (error) return reply({ error: 'We could not save your enquiry. Please try again.' }, 500);
    return reply({ success: true });
  } catch { return reply({ error: 'Please check your enquiry details.' }, 400); }
});
