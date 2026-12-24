import { Fragment } from "react";
import { APP_URL, cssVars } from "./site";

const RAIL = ["Your manuscript", "Editing", "Cover", "Formatting", "Publishing", "Launch"];

const FAQS = [
  {
    q: "Will it actually sound like me?",
    a: "Yes. Cleo writes from your answers, never from a template. The words, the stories and the way you tell them all come from you. The more you tell her, the more it sounds like you.",
  },
  {
    q: "I'm not a writer. Can I still do this?",
    a: "That's who Colaba is for. If you can tell a story out loud, you can write a book with Cleo. She handles structure, flow and polish. You bring the story.",
  },
  {
    q: "Is it really my book if AI helped write it?",
    a: "It's your life, your ideas and your words, shaped into chapters. That's the same job a human ghostwriter does, and nobody questions whose book that is. You approve every change.",
  },
  {
    q: "How is this different from a general AI chatbot?",
    a: "A chatbot waits for you to know what to ask. Cleo runs the interview, follows up on your answers, remembers what you've told her and builds a full book chapter by chapter. You don't prompt. You talk.",
  },
  {
    q: "What if my memory is patchy or my story is all over the place?",
    a: "Most people's is. Cleo's follow-up questions help you recover details, and she organizes scattered stories into an order that makes sense to a reader.",
  },
  {
    q: "How long does a book take?",
    a: "As fast as you show up. One conversation gets you one chapter draft. Talk every day and you move quickly. Talk on weekends and you still finish.",
  },
  {
    q: "Can I edit what Cleo writes?",
    a: "Every chapter is yours to change, cut or rewrite. Cleo gives you the draft. You have the final say.",
  },
  {
    q: "Is the free plan really free?",
    a: "Yes. No card needed. Start a conversation with Cleo and see your first pages before you pay anything.",
  },
];

/** Afterword: the publishing hand-off and the questions. */
export default function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <div className="hand" data-rv>
          <div>
            <h2>Want the rest handled too?</h2>
            <p>
              {
                "A manuscript isn't a book on a shelf yet. It still needs editing, a cover, formatting, publishing and a launch. Some authors love doing that themselves. If you'd rather hand it over, our publishing team takes it from there."
              }
            </p>
          </div>
          <div className="rail" aria-label="From manuscript to launch">
            {RAIL.map((stage, k) => (
              <Fragment key={stage}>
                {k > 0 && <i>→</i>}
                <b style={cssVars({ "--k": k })}>{stage}</b>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="faq-grid">
          <div className="faq-side">
            <div className="eyebrow" data-rv>
              Afterword · Questions
            </div>
            <h2 className="h2" data-rv style={cssVars({ "--d": 1 })}>
              What authors ask before they start.
            </h2>
            <p className="lead" data-rv style={cssVars({ "--d": 2 })}>
              Still not sure? Start a conversation with Cleo and see your first pages before you
              pay anything.
            </p>
            <div data-rv style={cssVars({ "--d": 3 })}>
              <a className="btn btn-primary" href={APP_URL}>
                Start your book free
              </a>
            </div>
          </div>
          <div data-rv="right">
            {FAQS.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
