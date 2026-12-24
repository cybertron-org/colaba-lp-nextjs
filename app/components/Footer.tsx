import Image from "next/image";
import Link from "next/link";
import { APP_URL } from "./site";

const LINKS = [
  // { href: "/#cleo", label: "Meet Cleo" },
  // { href: "/#how", label: "How it works" },
  // { href: "/#pricing", label: "Pricing" },
  // { href: "/#faq", label: "FAQ" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/contact", label: "Contact Us" },
];

/**
 * The site footer: logo, links and copyright.
 * On the home page it sits inside the closing section (`inside`); on other pages it brings its own dark band.
 */
export default function Footer({ inside = false }: { inside?: boolean }) {
  const foot = (
    <div className="foot">
      <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} />
      <nav aria-label="Footer">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <a href={APP_URL}>Log in</a>
      </nav>
      <small>© 2026 Colaba.ai · AI ghostwriting for memoir and self-help authors</small>
    </div>
  );

  if (inside) return foot;

  return (
    <footer className="last on-ink legal-footer">
      <div className="wrap">{foot}</div>
    </footer>
  );
}
