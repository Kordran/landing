import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Kordran website.",
  alternates: { canonical: "/terms" },
};

// Legal name stays "Kordran" until the entity is formed. Revisit on December 4, 2026.
export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-10 py-16">
      <p className="font-sans text-meta text-ink-muted">
        <Link href="/">Home</Link>
      </p>
      <h1 className="mt-6 font-display text-display-sm font-normal tracking-[-0.025em] text-ink-primary">
        Terms
      </h1>
      <p className="mt-4 font-sans text-meta text-ink-muted">
        Last updated: November 30, 2026
      </p>
      <div className="mt-8 space-y-5 font-sans text-body-sm text-black">
        <p>
          By using this website, you agree to these terms. This site is
          operated by Kordran.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Purpose of the site
        </h2>
        <p>
          This website describes how Kordran audits records, maps true landed
          cost, and hands a manufacturer&apos;s team dispute packets, scrap
          bids, and sourcing math. The customer&apos;s broker files with
          customs. The customer&apos;s team keeps control of vendor
          relationships. Nothing here is an offer of services, legal or
          financial advice, or a guarantee of a credit or future savings.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          No customer relationship
        </h2>
        <p>
          Emailing Kordran does not create a customer, advisory, or fiduciary
          relationship. An engagement starts only with a separate written
          agreement.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          What you send
        </h2>
        <p>
          Do not send information you are not allowed to share, including
          someone else&apos;s trade secrets or material a contract or law
          restricts.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Intellectual property
        </h2>
        <p>
          Site content and branding are owned by Kordran or its licensors.
          Don&apos;t copy them for a commercial use without written consent.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Limitation of liability
        </h2>
        <p>
          To the fullest extent the law allows, Kordran is not liable for
          damages from use of this website or reliance on it. The site is
          provided as is.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Governing law
        </h2>
        <p>
          These terms are governed by the laws of the State of California,
          without regard to conflict-of-law rules.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Contact
        </h2>
        <p>
          Questions about these terms go to{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </div>
    </main>
  );
}
