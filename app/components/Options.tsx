const ROUTES = [
  {
    name: "Write it alone",
    takes: "Hundreds of hours at a keyboard, plus the discipline to keep going",
    result: "Most drafts stall after a few chapters",
  },
  {
    name: "Hire a ghostwriter",
    takes: "Thousands of dollars and months of back and forth",
    result: "A good book, if you can afford it and wait for it",
  },
  {
    name: "Ask a general AI chatbot",
    takes: "Knowing exactly what to prompt, every single time",
    result: "Pages that sound like everyone and no one",
  },
  {
    name: "Write with Cleo",
    takes: "Honest answers to good questions",
    result: "Chapters in your voice, one conversation at a time",
    best: true,
  },
];

/** Chapter four: your options. */
export default function Options() {
  return (
    <section className="sec" id="options">
      <div className="wrap">
        <div className="eyebrow" data-rv>
          Chapter four · Your options
        </div>
        <h2 className="h2" style={{ maxWidth: "20ch" }} data-rv>
          Four ways to write a book. One is built for busy people with a real story.
        </h2>
        <div className="tbl" data-rv>
          <table>
            <thead>
              <tr>
                <th scope="col">Route</th>
                <th scope="col">What it takes from you</th>
                <th scope="col">What usually happens</th>
              </tr>
            </thead>
            <tbody>
              {ROUTES.map((route) => (
                <tr key={route.name}>
                  <th scope="row">
                    <span>
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        {route.best ? (
                          <path
                            d="M4 10.5l4 4 8-9"
                            stroke="#8f5a05"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ) : (
                          <path
                            d="M5 5l10 10M15 5L5 15"
                            stroke="#c9bca6"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        )}
                      </svg>
                      {route.name}
                    </span>
                  </th>
                  {/* data-label shows as a heading when the table turns into cards on phones */}
                  <td data-label="What it takes from you">{route.takes}</td>
                  <td data-label="What usually happens">{route.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
