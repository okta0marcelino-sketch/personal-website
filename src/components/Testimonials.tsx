interface Review {
  name: string;
  company: string;
  quote: string;
}

// Edit the wording here. Keep each quote confirmed by the person it is attributed to.
const REVIEWS: Review[] = [
  {
    name: "Yolanda",
    company: "Sinarmas Land",
    quote:
      "Marcelino built reliable Katalon automation for our website and always checked the result against the Figma designs. Detail-oriented and easy to coordinate with.",
  },
  {
    name: "Azmi",
    company: "XL Axiata",
    quote:
      "He covered our telecom flows end to end, from number selection to data packages and wallet top-ups. His automation caught issues early, before they reached users.",
  },
  {
    name: "Satrio",
    company: "XL Axiata",
    quote:
      "Strong on both functional and load testing. His JMeter runs and API checks gave us clear, evidence-based results we could act on right away.",
  },
  {
    name: "Iqbal",
    company: "IDStar",
    quote:
      "A dependable engineer on our banking and insurance platforms. He validates data deep in the backend, not just what shows up on the screen.",
  },
  {
    name: "Agung",
    company: "Prudential",
    quote:
      "Careful with edge cases and clear in how he reports them. Working with Marcelino made our releases noticeably more predictable.",
  },
  {
    name: "Mba Fitri",
    company: "XL Axiata",
    quote:
      "Proactive, communicative and quick to learn the product. He turned our manual test cases into stable automation the whole team could rely on.",
  },
  {
    name: "Fauzi",
    company: "Mola TV",
    quote:
      "He automated web and mobile flows across several streaming and e-commerce products, and he traces production issues through the logs quickly and accurately.",
  },
  {
    name: "Ipal",
    company: "Mola TV",
    quote:
      "A great teammate who owns his work. Fast at finding which service is failing, and always willing to explain the root cause to the team.",
  },
  {
    name: "Samuel",
    company: "Bank BNI",
    quote:
      "He automated our SPAN test cases and cut the regression cycle dramatically. His SOPs let the wider QA team run the suite on their own.",
  },
  {
    name: "Burhan",
    company: "Bank BNI",
    quote:
      "Reliable on critical corporate payment flows. His automation reports, with screenshot evidence and clear pass/fail summaries, made stakeholder reviews easy.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews">
      <h2>From my teammates</h2>
      <div className="quotes">{REVIEWS.map(review => (
        <blockquote key={review.name}>“{review.quote}”
          <cite>{review.name} · {review.company}</cite>
        </blockquote>
      ))}</div>
    </section>
  );
}
