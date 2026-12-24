import type { Metadata } from "next";
import Link from "next/link";
import Footer from "./components/Footer";
import Motes from "./components/Motes";
import PageNav from "./components/PageNav";

export const metadata: Metadata = {
  title: "Page not found | Colaba",
};

/** Shown for any address that doesn't exist. */
export default function NotFound() {
  return (
    <>
      <PageNav />

      <main className="nf on-ink">
        <Motes />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <p className="nf-code" aria-hidden="true">
            404
          </p>
          <p className="eyebrow">Page not found</p>
          <h1>This page is still a blank page.</h1>
          <p className="lead">
            The link may be old, or the address may have a typo. Your story is still waiting, so let’s get you back.
          </p>
          <div className="nf-cta">
            <Link className="btn btn-primary" href="/">
              Back to home →
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
