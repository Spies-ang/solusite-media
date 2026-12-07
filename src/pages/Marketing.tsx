import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import { useReveal } from "@/hooks/use-reveal";
import { Helmet } from "react-helmet-async";

const wa = (pkg: string) =>
  "https://wa.me/27662698553?text=" +
  encodeURIComponent(`Hi Solusite Media, I'm interested in the ${pkg} social media package.`);

const packages = [
  {
    heading: "Manage",
    price: "R3,500",
    details: [
      "We run your existing social media pages",
      "Scheduling and posting of the content you already have",
      "Profile clean-up and consistent branding",
      "No new content creation",
    ],
  },
  {
    heading: "Grow",
    price: "R5,500",
    details: [
      "Small monthly content package made for you",
      "Managed across multiple platforms",
      "Regular posting on a set schedule",
      "We reply to comments and messages for you",
    ],
  },
  {
    heading: "Full Media House",
    price: "R12,800",
    details: [
      "Full content creation — photos, video and graphics",
      "Management across all your platforms",
      "Daily client interaction and message handling",
      "Monthly strategy and results report",
    ],
  },
  {
    heading: "Enterprise",
    price: "Quote",
    details: [
      "Website development and social media under one roof",
      "SEO, Google and social working together",
      "Built around your business and locations",
      "One person accountable for everything",
    ],
  },
];

const faqs = [
  ["How much does social media management cost in South Africa?", "Solusite Media's social media packages start at R3,500 per month for managing existing pages, R5,500 for a small content package across multiple platforms, and R12,800 for full content creation and management."],
  ["Do you create the content?", "The R5,500 Grow package includes a small content package. The R12,800 Full Media House includes full content creation. The R3,500 Manage package uses content you already have."],
  ["Can you do my website and social media together?", "Yes. The Enterprise option combines website development, SEO and social media management, priced by quote."],
  ["Where do you work?", "Based in Pretoria and working with businesses across South Africa. Final scope and any travel for content shoots are confirmed by quote."],
];

const Marketing = () => {
  useReveal();
  return (
  <>
    <Helmet>
      <title>Social Media Management & Marketing Packages South Africa | Solusite Media</title>
      <meta name="description" content="Social media management, content creation and SEO packages for South African businesses from R3,500/month. Pretoria-based Solusite Media — manage, grow, or full media house." />
      <link rel="canonical" href="https://solusitemedia.co.za/marketing" />
      <meta property="og:title" content="Social Media & Marketing Packages | Solusite Media" />
      <meta property="og:description" content="Social media management and content creation from R3,500/month for South African businesses." />
      <meta property="og:url" content="https://solusitemedia.co.za/marketing" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      })}</script>
    </Helmet>
    <Nav />
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-meta">
            <span className="hero-meta-dot" />
            <span>Social Media · Content · SEO · South Africa</span>
          </div>
          <h1>
            A website gets you found.<br />
            <em>Marketing gets you chosen.</em>
          </h1>
          <p className="hero-sub">
            Social media management, content creation and SEO for South African businesses — so customers see you, trust you, and message you.
          </p>
          <div className="hero-actions">
            <a href="#packages" className="btn btn-primary">See packages <span className="btn-arrow">→</span></a>
            <a href={wa("marketing")} target="_blank" rel="noreferrer" className="btn btn-secondary">Get a quote</a>
          </div>
        </div>
      </section>

      <section id="packages">
        <div className="container">
          <h2 className="section-label" style={{ margin: 0 }}><span>Monthly marketing packages</span></h2>
          <div className="pricing-grid" style={{ marginTop: 32, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {packages.map((p) => (
              <div className="pricing-card" key={p.heading}>
                <div className="pricing-card-header">
                  <h3>{p.heading}</h3>
                  <div className="pricing-price">
                    <span className="pricing-price-num">{p.price}</span>
                    {p.price !== "Quote" && <span className="pricing-price-sub">per month</span>}
                  </div>
                </div>
                <ul className="pricing-list">
                  {p.details.map((d) => (
                    <li key={d}><span className="pricing-check">✓</span><span>{d}</span></li>
                  ))}
                </ul>
                <a href={wa(p.heading)} target="_blank" rel="noreferrer" className="btn btn-primary pricing-cta">
                  {p.price === "Quote" ? "Request a quote" : "Ask about this"} <span className="btn-arrow">→</span>
                </a>
              </div>
            ))}
          </div>
          <p className="section-lede" style={{ marginTop: 40 }}>
            Final scope depends on your platforms and where you're based — every package is confirmed by quote before you pay.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-label">Questions</div>
          {faqs.map(([q, a]) => (
            <div key={q} style={{ padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
              <h3 style={{ fontFamily: "var(--display)", fontWeight: 300, fontSize: 24, marginBottom: 8 }}>{q}</h3>
              <p style={{ fontFamily: "var(--serif)", color: "var(--fg-dim)", fontSize: 17 }}>{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppFloat />
  </>
);
};

export default Marketing;