import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { startWebsitesCount } from "@/lib/count-websites";
import "./websites.css";
import proTall from "@/assets/websites/pro-tall.webp";
import proWide from "@/assets/websites/pro-wide.webp";
import labelleTall from "@/assets/websites/labelle-tall.webp";
import labelleWide from "@/assets/websites/labelle-wide.webp";
import buildersTall from "@/assets/websites/builders-tall.webp";
import buildersWide from "@/assets/websites/builders-wide.webp";
import carsTall from "@/assets/websites/cars-tall.webp";
import carsWide from "@/assets/websites/cars-wide.webp";
import homeTall from "@/assets/websites/home-tall.webp";
import homeWide from "@/assets/websites/home-wide.webp";
import salonTall from "@/assets/websites/salon-tall.webp";
import salonWide from "@/assets/websites/salon-wide.webp";
import zakWide from "@/assets/websites/zak-wide.webp";
import solusiteWide from "@/assets/websites/solusite-wide.webp";

// Landing page for the Facebook and Instagram ad. Not linked from the menu and
// not indexed. The opening words of this message show the enquiry came from here.
const WHATSAPP =
  "https://wa.me/27662698553?text=" +
  encodeURIComponent("Hi Solusite, I saw your websites page and I want one for my business. My business is: ");

type Site = { name: string; kind: string; url: string; wide: string; tall?: string };

const sites: Site[] = [
  { name: "Marlow Building Co.", kind: "Builder", url: "https://solusite-builders.lovable.app", wide: buildersWide, tall: buildersTall },
  { name: "Pro Car Wash", kind: "Car wash", url: "https://aqua-gloss-gateway.lovable.app", wide: proWide, tall: proTall },
  { name: "La Belle", kind: "Hair and beauty salon", url: "https://labellebloom.lovable.app", wide: labelleWide, tall: labelleTall },
  { name: "Kestrel Auto Care", kind: "Car detailing", url: "https://solusite-cars.lovable.app", wide: carsWide, tall: carsTall },
  { name: "Brightside Home Cleaning", kind: "Home services", url: "https://solusite-home-care.lovable.app", wide: homeWide, tall: homeTall },
  { name: "Studio Alder", kind: "Hair salon", url: "https://solusite-salon.lovable.app", wide: salonWide, tall: salonTall },
  { name: "ZAK", kind: "Online shop", url: "https://zaksa.lovable.app", wide: zakWide },
  { name: "Solusite Media", kind: "Web design studio", url: "https://solusitemedia.co.za", wide: solusiteWide },
];

const Price = () => (
  <p className="ws-price">
    <span className="ws-sale">Sale</span>
    <span className="ws-sr">Was </span>
    <s>R6,200</s>
    <span>
      now from <strong>R2,500</strong>
    </span>
  </p>
);

const Websites = () => {
  const counter = useRef<ReturnType<typeof startWebsitesCount>>();
  useEffect(() => {
    counter.current = startWebsitesCount();
    return counter.current.stop;
  }, []);

  return (
  <main className="ws">
    <Helmet>
      <title>Websites we've designed | Solusite Media</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>

    <header className="ws-top">
      <p className="ws-brand">
        <i aria-hidden="true" />
        Solusite Media
      </p>
      <h1>
        Your business could <em>look like this.</em>
      </h1>
      <Price />
      <p className="ws-small">One page, live 5 days after you send your details.</p>
    </header>

    <div className="ws-head">
      <h2>Websites we've designed</h2>
      <p>Tap one to open it.</p>
    </div>

    <ul className="ws-grid">
      {sites.map((s, i) => (
        <li key={s.url} className={s.tall ? "ws-card" : "ws-card ws-card-wide"}>
          <a href={s.url} target="_blank" rel="noopener">
            <span className="ws-shot">
              <picture>
                {s.tall && <source media="(max-width: 767px)" srcSet={s.tall} width={804} height={1180} />}
                <img
                  src={s.wide}
                  width={1374}
                  height={859}
                  alt={`${s.name} website, first screen`}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </picture>
            </span>
            <span className="ws-meta">
              <span>
                <b>{s.name}</b>
                <small>{s.kind}</small>
              </span>
              <span className="ws-open">
                Open <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>

    <div className="ws-end">
      <h2>Want one for your business?</h2>
      <Price />
      <p className="ws-small">WhatsApp us your business name to start.</p>
    </div>

    <div className="ws-bar">
      <a href={WHATSAPP} target="_blank" rel="noopener" onClick={() => counter.current?.tap()}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" />
        </svg>
        Get mine on WhatsApp
      </a>
    </div>
  </main>
  );
};

export default Websites;
