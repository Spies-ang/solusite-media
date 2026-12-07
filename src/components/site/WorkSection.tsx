import { useEffect, useRef, useState } from "react";

const works = [
  { num: "001", name: "DIFFERENT Activewear", tag: "Online Store · South Africa", url: "https://different-stock-clearance.lovable.app" },
  { num: "002", name: "Villa Barranco", tag: "Restaurant · Waterkloof", url: "https://villa-barranco-solusite.lovable.app" },
  { num: "003", name: "Cutting Crew Hair Studio", tag: "Hair Salon · Riviera, Pretoria", url: "https://cutting-crew-solusite.lovable.app" },
  { num: "004", name: "Ts Group Hatfield Apartments", tag: "Accommodation · Hatfield", url: "https://ts-group-hatfield-solusite.lovable.app" },
  { num: "005", name: "Belle Vie Boutique Guesthouse", tag: "Guesthouse · Waterkloof Ridge", url: "https://belle-vie-guesthouse-solusite.lovable.app" },
  { num: "006", name: "90 Aspen Guest House", tag: "Guest House · Centurion", url: "https://aspen-guest-house-solusite.lovable.app" },
  { num: "007", name: "Reece's Creative Events", tag: "Event Planning · Pretoria", url: "https://reece-creative-events-solusite.lovable.app" },
  { num: "008", name: "Kataluma Function Venue", tag: "Function Venue · Zwavelpoort", url: "https://kataluma-function-venue-solusite.lovable.app" },
  { num: "009", name: "Tina's Doggie Salon", tag: "Dog Grooming · Bothasig", url: "https://tinas-doggie-salon-solusite.lovable.app" },
  { num: "010", name: "Behind the Beautiful Hair", tag: "Colour Specialist · Durbanville", url: "https://behind-the-beautiful-solusite.lovable.app" },
  { num: "011", name: "Halo Hair Lounge", tag: "Hair Lounge · Illovo, Johannesburg", url: "https://halo-hair-lounge-solusite.lovable.app" },
  { num: "012", name: "Hidden Beauty", tag: "Beauty Salon · Moreleta Park", url: "https://hidden-beauty-solusite.lovable.app" },
  { num: "013", name: "Wattie's Pampered Pooches", tag: "Dog Grooming · Magalieskruin", url: "https://watties-pampered-pooches-solusite.lovable.app" },
  { num: "014", name: "La-Di-Da Hair", tag: "Hair Salon · The Willows", url: "https://ladidah-hair-solusite.lovable.app" },
  { num: "015", name: "Escape Yoga Studio", tag: "Yoga Studio · The Willows", url: "https://escape-yoga-solusite.lovable.app" },
];

const WorkItem = ({ w, previewsEnabled }: { w: typeof works[number]; previewsEnabled: boolean }) => {
  const [hovered, setHovered] = useState(false);
  const hoverTimer = useRef<number | null>(null);

  const handleEnter = () => {
    if (!previewsEnabled) return;
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setHovered(true), 120);
  };
  const handleLeave = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    setHovered(false);
  };

  return (
    <a
      href={w.url}
      target="_blank"
      rel="noopener"
      className="work-item"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span className="work-num">{w.num}</span>
      <span className="work-name">{w.name}</span>
      <span className="work-tag">{w.tag}</span>
      <span className="work-arrow">→</span>
      {previewsEnabled && (
        <span className="work-preview" aria-hidden="true">
          {hovered && <iframe src={w.url} title={`${w.name} preview`} loading="lazy" />}
        </span>
      )}
    </a>
  );
};

const WorkSection = () => {
  const [previewsEnabled, setPreviewsEnabled] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce), (hover: none)");
    const update = () => setPreviewsEnabled(!mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return (
    <section id="work">
      <div className="container">
        <h2 className="section-label" style={{ margin: 0 }}>
          <span>02 — Recent work</span>
        </h2>

        <div className="work-intro">
          <div>
            <div className="work-count">103</div>
            <div className="work-count-label">Sites built for SA businesses</div>
          </div>
          <p className="work-intro-text">
            Restaurants, salons, guesthouses, venues, groomers and online stores. Every site below was built in the last three weeks — as a complete working demo before the client paid a cent.
          </p>
        </div>

        <div className="work-list">
          {works.map((w) => (
            <WorkItem key={w.num} w={w} previewsEnabled={previewsEnabled} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
