import Image from "next/image";
import Link from "next/link";
import { APP_URL } from "./site";

/** The top bar for the inner pages (privacy, terms, contact, 404): logo, back to home, start free. */
export default function PageNav() {
  return (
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
  );
}
