export const SITE_URL = "https://kordran.com";

export const siteUrl = SITE_URL;

export const siteName = "Kordran";

export const contactEmail = "contact@kordran.com";

export const defaultTitle =
  "Kordran | Supplier Billing, Tariff & Scrap Cash Recovery";

export const titleTemplate = "%s | Kordran";

export const siteDescription =
  "Kordran finds where manufacturers overpay on suppliers, freight, tariffs, and scrap, gives the team the proof to fix it, and screens new bills before bad rates stick.";

export const headline =
  "Kordran finds where you're overpaying on suppliers, freight, tariffs, and scrap. Then we give your team the proof to fix it.";

export const organizationDescription =
  "Kordran audits records, maps true landed cost, and hands the team dispute packets, competing scrap bids, and sourcing math. The client's broker files with customs. The client's team keeps control of vendor relationships. Kordran is not a customs broker and does not file customs entries.";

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
    name: "Kordran finds where you're overpaying on suppliers, freight, tariffs, and scrap.",
    description:
      "Most manufacturers leak margin in the gap between purchasing, customs, and accounts payable.",
  },
  {
    name: "Kordran audits your records and maps your true landed cost.",
    description:
      "Kordran hands the team supplier-by-supplier dispute packets, competing scrap bids, and sourcing math to cut future unit cost.",
  },
  {
    name: "Then we stay on it.",
    description:
      "Every month we screen new bills and price increases before bad rates stick, and track promised credits until they post.",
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
