export const SITE_URL = "https://kordran.com";

export const siteUrl = SITE_URL;

export const siteName = "Kordran";

export const contactEmail = "contact@kordran.com";

export const defaultTitle =
  "Kordran | Supplier Billing, Tariffs & Freight";

export const titleTemplate = "%s | Kordran";

export const siteDescription =
  "Supplier billing, tariffs, and freight. Kordran finds where you're overpaying. Then we go get it back.";

export const headline =
  "Supplier billing, tariffs & freight. Kordran finds where you're overpaying. Then we go get it back.";

export const organizationDescription =
  "Kordran audits records, models true landed cost, and works with the client's team until credits post, refund packages are with the customs broker, future unit pricing is reset, and scrap is out to bid. Kordran is not a customs broker and does not file customs entries.";

export const shareImagePlaces = "Based in California";

export const areasServed = ["California"] as const;

export const languages = ["English", "Spanish"] as const;

export const knowsAbout = [
  "supplier billing audits",
  "alloy surcharge verification",
  "tariff surcharge recovery",
  "freight audits",
  "aerospace scrap settlement audits",
  "true landed cost",
  "cross-border manufacturing cost recovery",
] as const;

/** Names are phrases that appear on the homepage. */
export const services = [
  {
    name: "Supplier billing, tariffs & freight.",
    description:
      "Kordran finds where you're overpaying. Then we go get it back.",
  },
  {
    name: "We own the fix.",
    description:
      "Kordran audits your records, models your true landed cost, and works alongside your team to see it through.",
  },
  {
    name: "Then we stay on it.",
    description:
      "We check new bills before they're paid and flag tariff or rate changes early, so the same problems don't come back.",
  },
] as const;

export const audience =
  "Manufacturers about $30M to $300M buying metal, components or imported parts: aerospace, defense, space, energy, medical, industrial.";

export const scope =
  "Kordran is not a customs broker and does not file customs entries. The client's broker files with customs. The client's team keeps control of vendor relationships. Kordran contacts a vendor only when the client explicitly directs it.";

// On unless the host explicitly sets INDEXING_ENABLED=false.
// The value is read when Next builds static routes, so it must be present at build time.
export const isIndexingEnabled = process.env.INDEXING_ENABLED !== "false";

export const organizationId = `${SITE_URL}/#organization`;

export const websiteId = `${SITE_URL}/#website`;

export const webpageId = `${SITE_URL}/#webpage`;
