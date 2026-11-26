import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page-hero not-found" data-shape="dust">
      <div className="container">
        <p className="label">[ Error 404 ]</p>
        <h1 className="display display-xl" data-anim="chars">
          Lost in the <span className="accent">noise.</span>
        </h1>
        <p className="lead">This page scattered. Everything else is still in place.</p>
        <div className="btn-row">
          <Link className="btn btn-cta" href="/">
            Back to home →
          </Link>
          <Link className="btn btn-ghost" href="/services">
            Browse services
          </Link>
        </div>
      </div>
    </section>
  );
}
