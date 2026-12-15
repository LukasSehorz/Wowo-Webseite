// Central company data. Everything the client will want to change lives here.
// Values marked TODO(client) are `null` until confirmed and render as „Angabe folgt“.

export type Pending = string | null;

export const PENDING_LABEL = "Angabe folgt";

export const site = {
  // name of the partnership as given by the client (12.10.2026): imprint, privacy policy, footer
  name: "Brandmaier Wolfgang und Rauscher Sebastian GbR",
  shortName: "Brandmaier & Rauscher",
  product: "Einlagen",
  // Canonical URLs, sitemap and Open Graph. NEXT_PUBLIC_SITE_URL overrides it, e.g. for a staging copy.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://br-einlagen.de",
  locale: "de_DE",
  lockup: {
    line1: "Brandmaier & Rauscher",
    line2: "Einlagen",
  },
  founders: ["Sebastian Rauscher", "Wolfgang Brandmaier"],
  contact: {
    // non-breaking space: postcode and town stay on one line
    address: "Berliner Straße 60, 84478\u00A0Waldkraiburg" as Pending,
    // correct number from Lukas (15.12.2026), replaces the dealer-directory mobile number
    phone: "08638 8733999" as Pending,
    email: "kontakt@br-einlagen.de" as Pending,
  },
  legal: {
    // TODO(client): Wirtschafts-Identifikationsnummer (§ 139c AO) or VAT ID, only if the
    // partnership has one. Both must then appear in the imprint (§ 5 Abs. 1 Nr. 6 DDG).
    businessId: null as Pending,
  },
  // web agency that runs hosting and mail delivery for the client (named in the privacy policy)
  agency: "SvH Consulting (Sehorz Lukas, vom Hofe Jannik GbR), Orlfing 1, 84405 Dorfen",
  manufacturerUrl: "https://www.formthotics.com/de_de",
  // Therapist and retailer directory of the German distributor (ME & Friends AG). Only this
  // path works: /therapeutenverzeichnis/ answers with a 301 to the start page. The
  // manufacturer himself (formthotics.com) has no partner search for end customers.
  partnerDirectoryUrl: "https://www.funktionelle-einlagen.de/haendlerverzeichnis/",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Start", href: "/" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Gutscheine", href: "/gutscheine" },
];

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

export const orderHref = "/gutscheine#anfrage";

export const headerCta = { label: "Gutscheine anfragen", href: orderHref };
