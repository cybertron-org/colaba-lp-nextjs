import { APP_URL, cssVars } from "./site";
import { Arrow, Check, Ico, Wave } from "./ui";

const CHAPTERS = [
  "Five O'Clock and the Floor Above",
  "My Father's Recipes Don't Bend",
  "The Regular at Ten Past Five",
  "What the Oven Kept",
];

/** Chapter six: what you walk away with. Tiles sit on a Bootstrap row. */
export default function Gains() {
  return (
    <section className="sec gains" id="gains">
      <div className="wrap">
        <h2 className="h2" style={{ maxWidth: "18ch" }} data-rv>
          {"Here's what changes when you start."}
        </h2>
        <div className="bento">
          <div className="row cards-row" data-stagger>
            <div className="col-12 col-lg-8">
              <div className="tile wide" data-rv>
                <h3>A finished manuscript</h3>
                <p>
                  Real chapters, start to finish, ready for an editor or a publisher. More than
                  notes, more than an outline.
                </p>
                <div className="art">
                  <div className="toc">
                    {CHAPTERS.map((title, k) => (
                      <div key={title} style={cssVars({ "--k": k })}>
                        <i>
                          <Check size={10} stroke="#fff" width={2.4} />
                        </i>
                        {title}
                      </div>
                    ))}
                  </div>
                  <div className="meter">
                    <i />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 d-none d-md-block">
              <div className="tile" data-rv>
                <h3>Progress you can see</h3>
                <p>Every conversation ends with a chapter draft in your hands.</p>
                <div className="art ring">
                  <svg viewBox="0 0 84 84" aria-hidden="true">
                    <circle className="bg" cx="42" cy="42" r="34" />
                    <circle className="fg" cx="42" cy="42" r="34" />
                  </svg>
                  <div>
                    <b>9 of 12</b>
                    <span>chapters written, in this example</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4">
              <div className="tile" data-rv>
                <h3>A book that sounds like you</h3>
                <p>
                  Your phrases. Your humor. The people who know you will hear your voice on every
                  page.
                </p>
                <div className="art say">
                  <Wave />
                  <Arrow size={22} />
                  <q>{"the way you'd tell it at dinner"}</q>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 d-none d-md-block">
              <div className="tile" data-rv>
                <Ico>
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7v5l3.5 2" />
                </Ico>
                <h3>Your time back</h3>
                <p>
                  {
                    "Talk through a chapter in the time you'd spend on a phone call. No staring at a screen for hours."
                  }
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-4 d-none d-md-block">
              <div className="tile" data-rv>
                <Ico>
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                  <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
                </Ico>
                <h3>The stories you forgot you had</h3>
                <p>
                  {
                    "Cleo's follow-ups surface memories and lessons you'd never have thought to write down."
                  }
                </p>
              </div>
            </div>

            <div className="col-12">
              <div className="tile wide dark final" data-rv>
                <div className="copy">
                  <h3>The story, finally on paper</h3>
                  <p>
                    For your readers, your clients or your grandkids. Out of your head and into the
                    world, where it can outlive you.
                  </p>
                  <div>
                    <a className="btn btn-primary" href={APP_URL}>
                      Start your book free
                    </a>
                  </div>
                </div>
                {/* A finished hardback: front cover, page block, back cover and a ribbon */}
                <div className="shelf" aria-hidden="true">
                  <div className="b3">
                    <i className="b3-back" />
                    <i className="b3-pages" />
                    <div className="b3-cover">
                      <small>A memoir</small>
                      <b>What the Oven Kept</b>
                      {/* <span>by Cleo</span> */}
                    </div>
                    <i className="b3-ribbon" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
