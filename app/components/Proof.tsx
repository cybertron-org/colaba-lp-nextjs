const FACTS = [
  {
    title: "No writing experience needed",
    text: "If you can tell a story out loud, you can finish a book.",
  },
  {
    title: "One conversation, one chapter draft",
    text: "Real progress every time you show up.",
  },
  {
    title: "Your voice, your book",
    text: "Every chapter is written from your own answers, and you approve every change.",
  },
];

const KINDS = [
  "Memoirs",
  "Family histories",
  "Self-help books",
  "Founder stories",
  "Business books",
  "Novels",
  "Life lessons",
  "Autobiographies",
];

/** Three facts and the moving band of book kinds. */
export default function Proof() {
  return (
    <section className="proof">
      <div className="wrap">
        <div className="proof-grid" data-stagger>
          {FACTS.map((fact) => (
            <div key={fact.title} data-rv>
              <h3>{fact.title}</h3>
              <p>{fact.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          {[0, 1].map((set) => (
            <div className="mq-set" key={set}>
              {KINDS.map((kind) => (
                <span key={kind}>{kind}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
