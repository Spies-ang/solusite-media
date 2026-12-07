const pricingOptions = [
  {
    heading: "Starter",
    price: "R2,500",
    priceSub: "once-off",
    details: [
      "A clean, mobile-friendly one-page website",
      "WhatsApp, call and email buttons built in",
      "Basic Google setup so you can be found",
      "Handed over and connected to the domain or host you choose",
      "No domain, hosting or email included — perfect if you already have them",
    ],
    cta: "Start small",
    href: "#contact",
  },
  {
    heading: "Business",
    price: "R8,500",
    priceSub: "once-off · most popular",
    details: [
      "Up to 7 pages, written and designed for your business",
      "Free .co.za domain and hosting for a full year",
      "Professional email address included",
      "Two content updates every month for 12 months",
      "Google Business Profile, Search Console and SEO setup",
      "Pay R2,500 to start and the rest once you're happy",
    ],
    cta: "Get the full package",
    href: "#contact",
  },
  {
    heading: "Monthly",
    price: "R750",
    priceSub: "per month",
    details: [
      "R2,500 to start",
      "Free domain included",
      "Professional email included",
      "Hosting, updates and support handled for you",
      "Continue for as long as you like, month to month",
    ],
    cta: "Get started",
    href: "#contact",
  },
];

const OfferSection = () => (
  <section id="offer">
    <div className="container">
      <div className="section-label">
        <span>04 — Pricing</span>
      </div>

      <div className="pricing-grid">
        {pricingOptions.map((option) => (
          <div className="pricing-card" key={option.heading}>
            <div className="pricing-card-header">
              <h3>{option.heading}</h3>
              <div className="pricing-price">
                <span className="pricing-price-num">{option.price}</span>
                {option.priceSub && (
                  <span className="pricing-price-sub">{option.priceSub}</span>
                )}
              </div>
            </div>

            <ul className="pricing-list">
              {option.details.map((detail, i) => (
                <li key={i}>
                  <span className="pricing-check">✓</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <a href={option.href} className="btn btn-primary pricing-cta">
              {option.cta} <span className="btn-arrow">→</span>
            </a>
          </div>
        ))}
      </div>

      <p className="section-lede" style={{ marginTop: 40 }}>
        Need people to actually see it? <a href="/marketing" style={{ color: "var(--accent)" }}>See social media &amp; marketing packages →</a>
      </p>
    </div>
  </section>
);

export default OfferSection;
