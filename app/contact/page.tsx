import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Motes from "../components/Motes";
import PageNav from "../components/PageNav";

export const metadata: Metadata = {
  title: "Contact Us | Colaba",
  description: "Questions about Colaba, your book or your plan? Reach out and a real person from the Colaba team will get back to you.",
};

const EMAIL = "support@colaba.ai";

const TOPICS = ["A question about Colaba", "Help with my account", "Plans & billing", "Privacy or my data", "Something else"];

const WAYS = [
  {
    icon: "✉️",
    title: "Email us",
    text: "Write to the team any time. A real person will get back to you.",
    link: { href: `mailto:${EMAIL}`, label: EMAIL },
  },
  {
    icon: "💬",
    title: "Quick answers",
    text: "Most questions about writing with Cleo are already answered here.",
    link: { href: "/#faq", label: "Read the FAQ →" },
  },
  {
    icon: "🔒",
    title: "Your data",
    text: "How we protect your story, and the ground rules for using Colaba.",
    link: { href: "/privacy-policy", label: "Privacy Policy →" },
  },
];

export default function Contact() {
  return (
    <>
      <PageNav />

      <main className="legal">
        <section className="legal-hero on-ink">
          <Motes />
          <div className="glow" aria-hidden="true" />
          <div className="wrap">
            <p className="eyebrow">Contact</p>
            <h1>We’d love to hear from you</h1>
            <p className="lead">
              Questions about Colaba, your book or your plan? Reach out and a real person from the Colaba team will get
              back to you.
            </p>
          </div>
        </section>

        <div className="wrap">
          <div className="row row-cols-1 row-cols-md-3 cards-row legal-promises">
            {WAYS.map((w) => (
              <div className="col" key={w.title}>
                <div className="legal-card">
                  <span className="legal-emoji" aria-hidden="true">
                    {w.icon}
                  </span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  {w.link.href.startsWith("mailto:") ? (
                    <a className="contact-link" href={w.link.href}>
                      {w.link.label}
                    </a>
                  ) : (
                    <Link className="contact-link" href={w.link.href}>
                      {w.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <section className="contact-form-wrap" aria-labelledby="contact-form-title">
            <h2 id="contact-form-title">Send us a message</h2>
            <p>Pick a topic and write your message. It opens in your email app, ready to send to {EMAIL}.</p>

            {/* A GET form on a mailto: address turns `subject` and `body` into the email's subject and text */}
            <form className="contact-form" action={`mailto:${EMAIL}`} method="get">
              <label>
                Topic
                <select name="subject" defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Message
                <textarea name="body" rows={6} required placeholder="Tell us how we can help…" />
              </label>
              <button className="btn btn-primary" type="submit">
                Open in my email app →
              </button>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
