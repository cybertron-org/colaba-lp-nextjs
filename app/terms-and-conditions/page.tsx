import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "../components/Footer";
import Motes from "../components/Motes";

export const metadata: Metadata = {
  title: "Terms & Conditions | Colaba",
  description:
    "The ground rules for writing with Colaba.ai. Clear, fair and written so you always know where you stand with your story.",
};

const APP_URL = "https://write.colaba.ai/";
const EMAIL = "support@colaba.ai";

const META = ["🗓️ Last updated: November 30, 2026", "⏱️ 6 min read", "✍️ You own your book"];

const PROMISES = [
  { icon: "📖", title: "Your story, your rights", text: "You keep full ownership of everything you write with Colaba." },
  { icon: "🤝", title: "Fair, simple billing", text: "Clear monthly plans. Cancel any time from your account." },
  { icon: "🌱", title: "Use it responsibly", text: "A few common-sense rules that keep Colaba safe for every author." },
];

type Icon = { icon: string; text: string };

// Each section: paragraphs, then an optional bullet list, icon list or highlighted note.
type Section = {
  id: string;
  title: string;
  short: string;
  body: ReactNode[];
  list?: string[];
  icons?: Icon[];
  note?: Icon;
};

const SECTIONS: Section[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    short: "Acceptance of Terms",
    body: [
      "These Terms & Conditions (“Terms”) govern your use of Colaba.ai, including colaba.ai, write.colaba.ai and any related services.",
      <>
        By joining the waitlist, creating an account or using Colaba in any way, you agree to these Terms and to our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>. If you don’t agree, please don’t use the service.
      </>,
    ],
  },
  {
    id: "service",
    title: "The Colaba Service",
    short: "The Colaba Service",
    body: [
      "Colaba is an AI co-author. It listens to your stories through conversation or voice, helps you shape an outline, drafts chapters in your voice and supports you on the way to publishing.",
    ],
    list: [
      "Some features may be in beta or offered to waitlist members first, and may change as we improve them.",
      "We may add, change or remove features at any time. We’ll give you notice of any change that materially affects a paid plan.",
      "Optional publishing services may be provided with partners and may have their own terms, which we’ll show you before you buy.",
    ],
  },
  {
    id: "account",
    title: "Your Account",
    short: "Your Account",
    body: [
      "You must be at least 18 years old, or have permission from a parent or guardian, to use Colaba. Please give accurate information when you sign up and keep it up to date.",
      "You are responsible for keeping your login details safe and for everything that happens in your account. Tell us straight away if you think someone else has accessed it.",
    ],
  },
  {
    id: "content",
    title: "Your Content & Ownership",
    short: "Your Content & Ownership",
    body: ["Your stories, recordings, outlines, drafts and finished manuscripts (“Your Content”) belong to you."],
    list: [
      "You keep all rights to Your Content, including the book Colaba helps you write.",
      "You give us a limited permission to store, process and display Your Content only to provide the service to you.",
      "We never use Your Content to train AI models and never publish or share it without your instruction.",
      "You can export or delete Your Content at any time.",
    ],
  },
  {
    id: "ai-content",
    title: "AI-Generated Content",
    short: "AI-Generated Content",
    body: [
      "Colaba uses artificial intelligence to suggest and draft text. AI can make mistakes, misremember details or produce wording that needs editing.",
    ],
    note: {
      icon: "🧭",
      text: "You are the author. Please review everything before you publish, especially names, dates, facts and anything about real people.",
    },
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    short: "Acceptable Use",
    body: ["To keep Colaba safe and fair for every author, you agree not to:"],
    icons: [
      { icon: "⚖️", text: "Break any law or infringe anyone else’s copyright, privacy or other rights." },
      { icon: "🚫", text: "Create content that is defamatory, hateful, harassing or harmful." },
      { icon: "🧩", text: "Copy, reverse-engineer, resell or misuse the service or its technology." },
      { icon: "🤖", text: "Scrape, overload or try to break into Colaba or other users’ accounts." },
    ],
  },
  {
    id: "billing",
    title: "Plans, Billing & Refunds",
    short: "Plans, Billing & Refunds",
    body: [
      "Paid plans are billed in advance on a recurring basis (for example, monthly) until you cancel. Prices are shown before you subscribe and may change in future; we’ll tell you before a price change affects you.",
    ],
    list: [
      "You can cancel any time from your account. Your plan stays active until the end of the current billing period.",
      "Payments are handled by trusted third-party payment providers.",
      "Unless the law requires otherwise, payments already made are non-refundable. If something went wrong, contact us and we’ll do our best to make it right.",
    ],
  },
  {
    id: "ip",
    title: "Our Intellectual Property",
    short: "Our Intellectual Property",
    body: [
      "The Colaba name, logo, website, software, design and everything else we provide (apart from Your Content) belong to Duremere AI Solutions and are protected by intellectual property laws.",
      "We give you a personal, non-transferable right to use Colaba under these Terms. Feedback and ideas you send us may be used to improve the product, with no obligation to you.",
    ],
  },
  {
    id: "termination",
    title: "Suspension & Termination",
    short: "Suspension & Termination",
    body: [
      "You can stop using Colaba and close your account at any time. We may suspend or close an account that breaks these Terms or puts other users or the service at risk.",
      "Where reasonable, we’ll warn you first and give you a chance to export Your Content.",
    ],
  },
  {
    id: "liability",
    title: "Disclaimers & Limitation of Liability",
    short: "Disclaimers & Liability",
    body: [
      "Colaba is provided “as is” and “as available”. We work hard to keep it reliable, but we can’t promise it will always be uninterrupted, error-free, or that your book will reach any particular commercial result.",
      "To the fullest extent the law allows, Colaba is not liable for indirect or consequential losses, and our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing in these Terms limits any rights you have under consumer protection law.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    short: "Changes to These Terms",
    body: [
      "We may update these Terms from time to time. When we do, we’ll change the “Last updated” date above and, for important changes, let you know by email or in the app. If you keep using Colaba after a change, you accept the updated Terms.",
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    short: "Contact Us",
    body: [
      "Questions about these Terms? We’re happy to help. Reach out and a real person from the Colaba team will get back to you.",
    ],
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function TermsAndConditions() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Link className="nav-logo" href="/" aria-label="Colaba home">
            <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} priority />
          </Link>
          <div className="nav-cta legal-cta">
            <Link className="legal-back" href="/">
              ← Back to home
            </Link>
            <a className="btn btn-primary" href={APP_URL}>
              Start free
            </a>
          </div>
        </div>
      </header>

      <main className="legal">
        <section className="legal-hero on-ink">
          <Motes />
          <div className="glow" aria-hidden="true" />
          <div className="wrap">
            <p className="eyebrow">Legal &amp; Terms</p>
            <h1>Terms &amp; Conditions</h1>
            <p className="lead">
              The ground rules for writing with Colaba.ai. Clear, fair and written so you always know where you stand
              with your story.
            </p>
            <ul className="legal-meta">
              {META.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="wrap">
          <div className="row row-cols-1 row-cols-md-3 cards-row legal-promises">
            {PROMISES.map((p) => (
              <div className="col" key={p.title}>
                <div className="legal-card">
                  <span className="legal-emoji" aria-hidden="true">
                    {p.icon}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="row legal-body">
            <aside className="col-12 col-lg-3">
              <nav className="legal-toc" aria-label="On this page">
                <p>On this page</p>
                <ol>
                  {SECTIONS.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span>{num(i)}</span>
                        {s.short}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="col-12 col-lg-9">
              {SECTIONS.map((s, i) => (
                <section className="legal-sec" id={s.id} key={s.id}>
                  <span className="legal-num">{num(i)}</span>
                  <h2>{s.title}</h2>
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {s.icons && (
                    <div className="legal-icons">
                      {s.icons.map((item) => (
                        <p key={item.text}>
                          <span aria-hidden="true">{item.icon}</span>
                          {item.text}
                        </p>
                      ))}
                    </div>
                  )}
                  {s.note && (
                    <p className="legal-note">
                      <span aria-hidden="true">{s.note.icon}</span>
                      {s.note.text}
                    </p>
                  )}
                  {s.id === "contact" && (
                    <div className="legal-contact">
                      <a href={`mailto:${EMAIL}`}>✉️ {EMAIL}</a>
                      <Link className="btn btn-primary" href="/privacy-policy">
                        Read our Privacy Policy →
                      </Link>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
