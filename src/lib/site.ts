export const SITE_URL = "https://kordran.com";

export const siteUrl = SITE_URL;

export const siteName = "Kordran";

export const contactEmail = "contact@kordran.com";

export const defaultTitle =
  "Kordran | Supplier Billing, Tariffs & Freight";

export const titleTemplate = "%s | Kordran";

export const siteDescription =
  "Supplier billing, tariffs, and freight. Kordran finds where manufacturers overpay and drives the recovery until the money lands.";

export const headline =
  "Supplier billing, tariffs & freight. Kordran finds where you're overpaying—and drives the recovery until the money lands.";

export const organizationDescription =
  "Kordran audits records, models true landed cost, and works with the client's team until credits post, scrap bids are benchmarked, refund packages are with the customs broker, and future unit pricing is reset. Kordran is not a customs broker and does not file customs entries.";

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
    name: "Supplier billing, tariffs & freight. Kordran finds where you're overpaying—and drives the recovery until the money lands.",
    description:
      "Most manufacturers leak margin in the gap between purchasing, customs, and accounts payable.",
  },
  {
    name: "Kordran audits your records, models your true landed cost, and works alongside your team to execute the fix.",
    description:
      "Running supplier disputes until credits post, coordinating refund packages with your customs broker, and resetting future unit pricing. Scrap and revert come after that: competing bids, then the settlement checks.",
  },
  {
    name: "Then we stay on it.",
    description:
      "Every month we screen new bills and price hikes before bad rates stick, measured directly against hard dollars recovered and saved.",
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
