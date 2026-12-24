import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import Motes from "../components/Motes";

export const metadata: Metadata = {
  title: "Privacy Policy | Colaba",
  description:
    "How Colaba.ai collects, protects and respects your information, and why every word you write stays yours.",
};

const APP_URL = "https://write.colaba.ai/";
const EMAIL = "support@colaba.ai";

const META = ["🗓️ Last updated: November 30, 2026", "⏱️ 5 min read", "🔒 We never sell your data"];

const PROMISES = [
  { icon: "✍️", title: "Your words are yours", text: "Every manuscript, outline and recording belongs to you, and only you." },
  { icon: "🚫", title: "Never sold or rented", text: "We don’t sell, rent or trade your personal information to anyone." },
  {
    icon: "🛡️",
    title: "Secured end to end",
    text: "Your data lives on secured, monitored servers with limited, need-to-know access.",
  },
];

type Icon = { icon: string; text: string };

// Each section: paragraphs, then an optional bullet list, icon list or highlighted note.
type Section = { id: string; title: string; short: string; body: string[]; list?: string[]; icons?: Icon[]; note?: Icon };

const SECTIONS: Section[] = [
  {
    id: "introduction",
    title: "Introduction",
    short: "Introduction",
    body: [
      "This Privacy Policy explains how Colaba.ai handles information collected through colaba.ai, write.colaba.ai and our related services. It applies only to information collected through Colaba.",
      "We are deeply committed to protecting your personal information and keeping the stories you share with us confidential. By using Colaba, you agree to the practices described below.",
    ],
  },
  {
    id: "collection",
    title: "Information Collection, Use & Sharing",
    short: "Collection, Use & Sharing",
    body: [
      "We only have access to, and collect, information that you voluntarily give us, for example when you join the waitlist, create an account, talk to your AI co-author, or contact us by email.",
    ],
    list: [
      "We will never sell or rent your information to anyone.",
      "We use your information to respond to you, provide the service you signed up for and help you write your book.",
      "We don’t share your information with third parties except where it is necessary to fulfil your request (for example, a publishing service you have asked us to arrange).",
      "Unless you ask us not to, we may email you about new features, offers or changes to this policy.",
    ],
  },
  {
    id: "access",
    title: "Your Access to and Control Over Information",
    short: "Your Access & Control",
    body: [
      "You are in control. You can opt out of any future communication from us at any time, and you can contact us to do any of the following:",
    ],
    icons: [
      { icon: "👁️", text: "See what information we hold about you, if any." },
      { icon: "✏️", text: "Correct or update any information we hold about you." },
      { icon: "🗑️", text: "Ask us to delete the information we hold about you." },
      { icon: "💬", text: "Raise any concern about how we use your information." },
    ],
  },
  {
    id: "security",
    title: "Security",
    short: "Security",
    body: [
      "We take strict precautions to protect your information, both online and offline. Sensitive information is protected while it is transmitted to us and while it is stored.",
      "Only team members and contractors who need your information to do a specific job (such as billing or customer support) are given access to it. The servers that store your information are kept in a secure environment and are monitored and maintained.",
    ],
    note: {
      icon: "🔐",
      text: "We collect only what we need to deliver the service. We never share your personal information without your express consent.",
    },
  },
  {
    id: "payment",
    title: "Payment",
    short: "Payment",
    body: [
      "When you subscribe or buy a service, we collect the details needed to complete the order: your name, email address, billing address and phone number.",
    ],
    note: {
      icon: "💳",
      text: "Card payments are processed by trusted third-party payment providers. Colaba never stores your full card details on its own servers.",
    },
  },
  {
    id: "cookies",
    title: "IP Address & Cookies",
    short: "IP Address & Cookies",
    body: [
      "Our servers automatically record your IP address when you visit. We use it only to diagnose technical problems and to run the site.",
      "We use cookies to keep you signed in, remember your preferences, improve your experience and understand how Colaba is used. You can turn cookies off in your browser, but some features may then stop working.",
    ],
  },
  {
    id: "services",
    title: "Information About Our Services",
    short: "About Our Services",
    body: [
      "We work hard to describe our features and services accurately. However, we can’t guarantee that every description or other content on the site is always accurate, complete, reliable, current or error-free.",
      "If you believe a service is not as described, please contact us and we’ll put it right.",
    ],
  },
  {
    id: "ownership",
    title: "Confidentiality & Ownership",
    short: "Confidentiality & Ownership",
    body: [
      "Colaba works with complete confidentiality. Your conversations, recordings, outlines and drafts are never shared with third parties.",
    ],
    list: [
      "Everything written or edited with Colaba is your exclusive property. You are the only creator and owner of your book.",
      "We claim no rights over the content you create with our product.",
      "We never use your content to train AI models.",
    ],
  },
  {
    id: "originality",
    title: "Originality",
    short: "Originality",
    body: [
      "Colaba is built to write in your voice from your story. Content we generate for you is meant to be original and is never knowingly copied from another source. Where information from external sources is used, it should be properly credited.",
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    short: "Contact Us",
    body: [
      "If you have any questions about this policy, or feel we are not following it, please get in touch right away. We are committed to protecting your privacy and keeping your personal information confidential.",
    ],
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

export default function PrivacyPolicy() {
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
            <p className="eyebrow">Legal &amp; Privacy</p>
            <h1>Privacy Policy</h1>
            <p className="lead">
              Your story is personal. Here’s exactly how Colaba.ai collects, protects and respects your information,
              and why every word you write stays yours.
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
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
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
                      <a className="btn btn-primary" href={APP_URL}>
                        Start your book →
                      </a>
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
