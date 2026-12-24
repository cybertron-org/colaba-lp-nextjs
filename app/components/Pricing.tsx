import { APP_URL } from "./site";
import { Check } from "./ui";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    per: "forever",
    tagline: "Shape your idea and start your first draft.",
    cta: "Start free",
    heading: "What you get",
    features: [
      "Talk your idea through with Cleo",
      "A full outline, chapter by chapter",
      "Chapter drafts built from your own stories",
      "Write and edit by hand as much as you like",
      "Voice typing in any message",
      "Download your book as PDF or Word",
      "A one-time amount of AI usage to begin with",
    ],
  },
  {
    name: "Creator",
    price: "$25",
    per: "/ month",
    tagline: "Write your whole book with Cleo beside you.",
    cta: "Choose Creator",
    heading: "Everything in Free, and",
    features: [
      "Cleo in your outline, chapters and book review",
      "A live voice agent you can talk your book through with",
      "Pictures made for your pages",
      "More AI usage than Free, and it comes back every month",
      "A print-ready PDF of your book for Amazon KDP",
    ],
  },
  {
    name: "Author Pro",
    price: "$50",
    per: "/ month",
    tagline: "Everything it takes to finish your book and get it printed.",
    cta: "Finish my book",
    heading: "Everything in Creator, and",
    best: true,
    features: [
      "An editorial report on the whole book, with fixes",
      "Every print trim size and ornament, plus a Word file",
      "Front cover art made for your book",
      "Cleo Max, a stronger AI for your hardest pages",
      "Cleo remembers and edits twice as much",
      "First in line when your chapters are written",
    ],
  },
];

/** Chapter eight: pricing. Plans sit on a Bootstrap row. */
export default function Pricing() {
  return (
    <section className="sec pricing" id="pricing">
      <div className="wrap">
        <div className="eyebrow" data-rv>
          Chapter eight · Pricing
        </div>
        <h2 className="h2" data-rv>
          Start free. Upgrade when the book gets real.
        </h2>
        <div className="plans">
          <div className="row cards-row row-cols-1 row-cols-lg-3" data-stagger>
            {PLANS.map((plan) => (
              <div className="col" key={plan.name}>
                <div className={`plan${plan.best ? " best" : ""}`} data-rv>
                  {plan.best && <span className="badge">Recommended</span>}
                  <div className="name">{plan.name}</div>
                  <div className="price">
                    {plan.price}
                    <small>{plan.per}</small>
                  </div>
                  <p className="tagline">{plan.tagline}</p>
                  <a className={`btn ${plan.best ? "btn-primary" : "btn-ghost"}`} href={APP_URL}>
                    {plan.cta}
                  </a>
                  <h4>{plan.heading}</h4>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="plans-foot" data-rv>
          <span>Cancel anytime.</span>
          <span>Need more in a busy month? Add credits whenever you like.</span>
        </div>
      </div>
    </section>
  );
}
