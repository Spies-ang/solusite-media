import { useEffect, useRef, useState } from "react";

type Work = { num: string; name: string; tag: string; url: string };

// 001, 004 and 006 are made-up businesses. Never describe this list as clients.
const works: Work[] = [
  { num: "001", name: "Marlow Building Co.", tag: "Builder", url: "https://solusite-builders.lovable.app" },
  { num: "002", name: "Pro Car Wash", tag: "Car wash", url: "https://aqua-gloss-gateway.lovable.app" },
  { num: "003", name: "La Belle", tag: "Hair and beauty", url: "https://labellebloom.lovable.app" },
  { num: "004", name: "Brightside Home Cleaning", tag: "Home cleaning", url: "https://solusite-home-care.lovable.app" },
  { num: "005", name: "ZAK", tag: "Online store", url: "https://zaksa.lovable.app" },
  { num: "006", name: "Studio Alder", tag: "Hair salon", url: "https://solusite-salon.lovable.app" },
];

const WorkItem = ({ w, previewsEnabled }: { w: Work; previewsEnabled: boolean }) => {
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
          <span>04 · Recent work</span>
        </h2>

        <div className="work-intro">
          <div>
            <div className="work-count">300+</div>
            <div className="work-count-label">Sites built for SA businesses</div>
          </div>
          <p className="work-intro-text">
            Builders, salons, car washes, cleaners and online stores. Open any of these to see how it works. Some use made-up business names.
          </p>
        </div>

        <div className="work-list">
          {works.map((w) => (
            <WorkItem key={w.num} w={w} previewsEnabled={previewsEnabled} />
          ))}
        </div>
        <div className="section-cta">
          <a href="#contact" className="btn btn-primary">Get in touch <span className="btn-arrow">→</span></a>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
