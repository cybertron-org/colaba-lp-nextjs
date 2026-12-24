"use client";

import type { FormEvent } from "react";

/**
 * Name, email, phone and message. There is no mail server behind the site, so sending
 * opens the visitor's own email app with everything filled in, addressed to `to`.
 */
export default function ContactForm({ to }: { to: string }) {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const body = [
      `Name: ${name}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone") || "-"}`,
      "",
      String(f.get("message")),
    ].join("\n");
    const subject = `Message from ${name}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={send}>
      <div className="contact-row">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required placeholder="Your full name" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </label>
      </div>
      <label>
        <span>
          Phone number <span className="contact-optional">(optional)</span>
        </span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required placeholder="Tell us how we can help…" />
      </label>
      <button className="btn btn-primary" type="submit">
        Send message →
      </button>
    </form>
  );
}
