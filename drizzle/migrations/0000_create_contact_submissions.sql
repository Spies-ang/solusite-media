CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 first_name text NOT NULL CHECK (char_length(first_name) BETWEEN 1 AND 80),
 surname text NOT NULL CHECK (char_length(surname) BETWEEN 1 AND 80),
 business_name text NOT NULL DEFAULT '' CHECK (char_length(business_name) <= 160),
 problem text NOT NULL DEFAULT '' CHECK (char_length(problem) <= 2000),
 service text NOT NULL CHECK (service IN ('Website','Social media','SEO','Website and marketing','Not sure yet')),
 budget_type text NOT NULL CHECK (budget_type IN ('once-off','monthly')),
 budget text NOT NULL CHECK (char_length(budget) BETWEEN 1 AND 80),
 email text NOT NULL CHECK (char_length(email) <= 255),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30),
 consent boolean NOT NULL CHECK (consent = true)
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.enquiry_rate_limits (key text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 1);
GRANT ALL ON public.enquiry_rate_limits TO service_role;
ALTER TABLE public.enquiry_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.allow_enquiry(rate_key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE total integer;
BEGIN
 INSERT INTO public.enquiry_rate_limits AS r(key) VALUES(rate_key)
 ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN r.window_start < now() - interval '1 hour' THEN 1 ELSE r.attempts + 1 END, window_start = CASE WHEN r.window_start < now() - interval '1 hour' THEN now() ELSE r.window_start END
 RETURNING attempts INTO total;
 RETURN total <= 5;
END; $$;
REVOKE ALL ON FUNCTION public.allow_enquiry(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.allow_enquiry(text) TO service_role;