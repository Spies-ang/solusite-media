const clients = [
  "Villa Barranco", "Cutting Crew", "Kataluma Venue", "Belle Vie Guesthouse", "Halo Hair Lounge",
  "Tina's Doggie Salon", "90 Aspen Guest House", "Escape Yoga", "DIFFERENT Activewear", "Reece's Creative Events",
  "Hidden Beauty", "La-Di-Da Hair", "Wattie's Pampered Pooches", "Ts Group Hatfield",
];

const ClientMarquee = () => (
  <div className="marquee" aria-label="Recent clients">
    <div className="marquee-track">
      {[...clients, ...clients].map((c, i) => (
        <span className="marquee-item" key={i} aria-hidden={i >= clients.length}>{c}</span>
      ))}
    </div>
  </div>
);

export default ClientMarquee;
