import type { Metadata } from "next";
import Link from "next/link";
import { contactEmail } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy for Kordran.",
  alternates: { canonical: "/privacy" },
};

// Legal name stays "Kordran" until the entity is formed. Revisit on December 4, 2026.
export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-10 py-16">
      <p className="font-sans text-meta text-ink-muted">
        <Link href="/">Home</Link>
      </p>
      <h1 className="mt-6 font-display text-display-sm font-normal tracking-[-0.025em] text-ink-primary">
        Privacy
      </h1>
      <p className="mt-4 font-sans text-meta text-ink-muted">
        Last updated: November 30, 2026
      </p>
      <div className="mt-8 space-y-5 font-sans text-body-sm text-black">
        <p>
          Kordran (&ldquo;we,&rdquo; &ldquo;us&rdquo;) reviews supplier,
          freight, tariff, and scrap records for manufacturers and gives their
          teams the proof to act. This policy describes information shared
          through this website.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Information we collect
        </h2>
        <p>
          If you email {contactEmail}, we receive the address you send from and
          whatever you include in the message. We do not run an inquiry form on
          this site.
        </p>
        <p>
          We may also collect basic technical data such as browser type, device
          information, and pages visited if analytics are enabled.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          How we use information
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>To read and reply to messages</li>
          <li>To talk with you about a possible engagement</li>
          <li>To operate and secure this website</li>
          <li>To meet legal obligations</li>
        </ul>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Sharing
        </h2>
        <p>
          We do not sell personal information. We may share it with providers
          who host email or this website, under confidentiality terms, or when
          the law requires it.
        </p>
        <h2 className="font-display text-lg font-normal text-ink-primary">
          Contact
        </h2>
        <p>
          Privacy questions go to{" "}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </div>
    </main>
  );
}
