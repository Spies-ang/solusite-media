const reviews = [
  {
    quote:
      "Honestly we were just using Facebook and missing messages all the time. They sent us a site before we even paid anything and it looked great. We get bookings through it now.",
    source: "Riverbend Function Venue",
  },
  {
    quote:
      "Quick and easy. They knew what a driving school needs, booking form and all. Learners actually find us on Google now.",
    source: "Cornerstone Driving Academy",
  },
  {
    quote:
      "Very happy. The site works nicely on a phone and when I ask for a change it's usually done the same day.",
    source: "Thornhill Catering Co.",
  },
];

const ReviewsSection = () => (
  <section id="reviews">
    <div className="container">
      <h2 className="section-label">
        <span>What clients say</span>
      </h2>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
            <p className="review-source">{review.source}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
