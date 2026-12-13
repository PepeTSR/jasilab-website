import { cvtAppUrl, cvtPath, cvtPublicAppUrl, isCvtRootSite } from "./site";
import { isProductTheme, isSuperhumanTheme } from "./cvt-theme";

export const jasiLabNav = [
 { href: "/research", label: "Research" },
 { href: "/products", label: "Products" },
 { href: "/journal", label: "Journal" },
 { href: "/about", label: "About" },
 { href: "/contact", label: "Contact" },
] as const;

export const productLinks = [
 {
 href: "https://cvt.co.ug",
 label: "CVT",
 tagline: "Trust platform for mobile identities - live in Kampala. Product home: cvt.co.ug.",
 },
 {
 href: "/tambla/",
 label: "Tambla",
 tagline:
 "The Orange Signal — verified rider hail across Uganda. Soft launching on Android.",
 },
 {
 href: "/products/zazu",
 label: "Zazu Africa Safaris",
 tagline:
 "WhatsApp tourism assistant - packages, offers, and guest support for Zazu Africa Safaris.",
 },
 { href: "/products/hay", label: "HAY", tagline: "Coming soon." },
 { href: "/products/carehome", label: "CareHome Optimisation", tagline: "Coming soon." },
] as const;

export type CvtNavItem = {
 href: string;
 label: string;
 external?: boolean;
};

/** Primary nav - short product nav on cvt.co.ug; full docs nav on jasilab.net/cvt */
export function getCvtNav(pathname = ""): CvtNavItem[] {
 if (isCvtRootSite) {
 const items: CvtNavItem[] = [
 { href: cvtPath(), label: "Home" },
 { href: cvtPath("#how-it-works"), label: "How it works" },
 ];
 if (isProductTheme) {
 items.push({ href: cvtPath("vision"), label: "Vision" });
  items.push({ href: cvtPath("platform"), label: "Platform" });
  items.push({ href: cvtPath("tambla"), label: "Tambla" });
  items.push({ href: cvtPath("guides"), label: "Guides" });
 } else {
 items.push({ href: cvtPath("vision"), label: "Vision" });
 }
 items.push({ href: cvtPath("partners"), label: "Partners" });

 // Product themes: primary CTA lives in the header button (top-right), not inline nav.
 if (!isProductTheme) {
 items.push(getCvtPrimaryCta(pathname));
 }

 return items;
 }

 return [
 { href: cvtPath(), label: "Home" },
 { href: cvtPath("vision"), label: "Vision" },
 { href: cvtPath("map"), label: "Map" },
 { href: cvtPath("roadmap"), label: "Roadmap" },
 { href: cvtPath("guides"), label: "Guides" },
 { href: cvtPath("concepts"), label: "Concepts" },
 { href: cvtPath("blog"), label: "Blog" },
 ];
}

/** Secondary links - footer on cvt.co.ug only */
export function getCvtFooterNav(): CvtNavItem[] {
 if (!isCvtRootSite) return [];

 if (isProductTheme) {
 return [
 { href: cvtPath("roadmap"), label: "Roadmap" },
 { href: cvtPath("map"), label: "Map" },
 { href: cvtPath("concepts"), label: "Concepts" },
 { href: cvtAppUrl, label: "Registry app", external: true },
 ];
 }

 return [
 { href: cvtPath("guides"), label: "Guides" },
 { href: cvtPath("roadmap"), label: "Roadmap" },
 { href: cvtPath("map"), label: "Map" },
 { href: cvtPath("concepts"), label: "Concepts" },
 { href: cvtAppUrl, label: "Registry app", external: true },
 ];
}

export const cvtConcepts = [
 { slug: "trust-profile", title: "Trust Profile", summary: "Your current standing and highlights, built from verified facts." },
 { slug: "trust-timeline", title: "Trust Timeline", summary: "Verified history that does not change silently." },
 { slug: "trust-level", title: "Trust Level", summary: "Bronze through Platinum - standing that grows with verified positive signals." },
 { slug: "trust-passport", title: "Trust Passport", summary: "Portable standing you can share with partners under consent." },
 { slug: "good-standing", title: "Good Standing", summary: "A clear status based on verified record, cover and tenure." },
 { slug: "stage-b-moderation", title: "Fair complaints", summary: "Complaints are reviewed before they can affect standing - rumours do not." },
 { slug: "soft-search", title: "Screening check", summary: "Summary standing for early screening - no conduct narrative." },
 { slug: "enhanced-search", title: "Consented review", summary: "Richer detail when someone grants purpose-specific consent." },
 { slug: "hard-search", title: "Restricted disclosure", summary: "Limited legal access - contract, approval and audit only." },
] as const;

export { cvtAppUrl };
export const cvtWhatsAppPhone = "+256 795 990923";
export const cvtWhatsAppUrl = "https://wa.me/256795990923";

/** Public apply landing page on the Next.js app (www.cvt.co.ug). */
export const cvtApplyUrl = `${cvtPublicAppUrl}/en/apply`;

/** Verified member portal on the public app (www.cvt.co.ug). */
export const cvtMyCvtUrl = `${cvtPublicAppUrl}/en/my-cvt`;

/** Enterprise partner portal on cvt.ug. */
export const cvtEnterpriseUrl = `${cvtAppUrl}/enterprise`;

export type CvtPrimaryCta = {
 href: string;
 label: string;
 /** Opens in a new tab when true (default). */
 external?: boolean;
};

export function getCvtEnterpriseCta(): CvtPrimaryCta {
 return { href: cvtEnterpriseUrl, label: "Enterprise", external: true };
}

function getCvtMyCvtCta(): CvtPrimaryCta {
 return { href: cvtMyCvtUrl, label: "My CVT", external: true };
}

export function isPartnersPath(pathname: string): boolean {
 const norm = pathname.replace(/\/$/, "") || "/";
 return norm === "/partners" || norm.endsWith("/partners");
}

/** Primary action in header, hero, and mobile bar - superhuman dev uses Get verified. */
export function getCvtPrimaryCta(pathname?: string): CvtPrimaryCta {
 if (pathname && isPartnersPath(pathname)) {
 return getCvtEnterpriseCta();
 }
 if (isProductTheme) {
 return { href: cvtApplyUrl, label: "Get verified", external: true };
 }
 return { href: cvtWhatsAppUrl, label: "Try lookup", external: true };
}

/** Top-right header button - My CVT (or Enterprise on Partners). */
export function getCvtHeaderCta(pathname: string): CvtPrimaryCta {
 if (isPartnersPath(pathname)) {
 return getCvtEnterpriseCta();
 }
 if (isProductTheme) {
 return getCvtMyCvtCta();
 }
 return getCvtPrimaryCta(pathname);
}

export const cvtAppHostname = new URL(cvtAppUrl).hostname;

export function getCvtExploreLinks() {
 if (isCvtRootSite) {
 return [
      { href: cvtPath("vision"), label: "Vision", desc: "Why portable trust matters for Uganda and beyond" },
      { href: cvtPath("partners"), label: "Partners", desc: "Insurers, employers and integration" },
      { href: cvtPath("guides"), label: "Guides", desc: "Policies and frameworks" },
      { href: cvtPath("platform"), label: "Platform", desc: "Products on the trust layer" },
    ];
  }

  return [
    { href: cvtPath("vision"), label: "Vision", desc: "Why portable trust matters for Uganda and beyond" },
    { href: cvtPath("map"), label: "Project map", desc: "From transport to full platform" },
    { href: cvtPath("roadmap"), label: "Roadmap", desc: "Where CVT goes next" },
    { href: cvtPath("concepts"), label: "Concepts", desc: "Plain-language explainers" },
    { href: cvtPath("guides"), label: "Guides", desc: "Policies and partner overview" },
    { href: cvtPath("platform"), label: "Platform", desc: "Products on the trust layer" },
  ];
}
