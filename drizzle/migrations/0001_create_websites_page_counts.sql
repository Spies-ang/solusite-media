CREATE TABLE public.websites_page_counts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  event text NOT NULL CHECK (event IN ('whatsapp_tap','scroll_25','scroll_50','scroll_75','scroll_100')),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.websites_page_counts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.websites_page_counts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.websites_page_counts TO service_role;