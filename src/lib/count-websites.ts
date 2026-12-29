// Anonymous counts for /websites: the event name only, never anything about the visitor.
// Each event goes out at most once per page view, and a failure is ignored.
type CountEvent = "whatsapp_tap" | "scroll_25" | "scroll_50" | "scroll_75" | "scroll_100";

const LIVE_HOSTS = ["solusitemedia.co.za", "www.solusitemedia.co.za"];
const STEPS = [25, 50, 75, 100] as const;

export function startWebsitesCount() {
  const sent = new Set<CountEvent>();

  const count = (event: CountEvent) => {
    try {
      if (sent.has(event) || !LIVE_HOSTS.includes(window.location.hostname)) return;
      sent.add(event);
      fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/count-websites`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
        body: JSON.stringify({ event }),
        credentials: "omit",
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Counting must never get in the way of the page.
    }
  };

  const onScroll = () => {
    const height = document.documentElement.scrollHeight;
    const seen = ((window.scrollY + window.innerHeight + 2) / height) * 100;
    for (const step of STEPS) if (seen >= step) count(`scroll_${step}`);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return { tap: () => count("whatsapp_tap"), stop: () => window.removeEventListener("scroll", onScroll) };
}
