import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="glow grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-accent-soft uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-4 text-muted">The link may be old, or the address has a typo.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-accent-strong px-5 py-3 text-sm font-medium text-white transition hover:bg-accent-strong/85"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
