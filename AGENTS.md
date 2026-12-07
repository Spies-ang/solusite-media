# AGENTS
- Section scroll-reveal lives in src/hooks/use-reveal.ts and targets `main section`; the toast region is a <section>, so global section spacing excludes it (it caused a blank band above the hero).

- Enquiry validation and budget options live in supabase/functions/_shared/enquiry-schema.ts and are shared by browser and Edge Function; one contract prevents inconsistent validation.
- Contact submissions are service-role-only with RLS and server-side rate limiting; visitor contact details must never be publicly readable.
