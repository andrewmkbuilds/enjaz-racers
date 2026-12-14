import { LOGO_WIDE } from "@/lib/brand";

// The canonical origin for every URL the site publishes. If a custom domain is
// connected later, change it here and in nothing else.
export const SITE_URL = "https://enjazracers.base44.app";
export const SITE_NAME = "Enjaz Racers";
export const SITE_LAST_UPDATED = "2026-12-14";

export const SOCIAL_IMAGE = LOGO_WIDE;
export const SOCIAL_IMAGE_WIDTH = 1893;
export const SOCIAL_IMAGE_HEIGHT = 917;

// Every publicly indexable page, in the order the sitemap lists it.
export const PUBLIC_PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.9" },
  { path: "/partners", changefreq: "monthly", priority: "0.9" },
  { path: "/engineering", changefreq: "monthly", priority: "0.8" },
  { path: "/team", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "yearly", priority: "0.6" },
];

export const canonicalUrl = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// The complete head() payload for one public page.
export function pageMeta({ title, description, path, type = "website" }) {
  const url = canonicalUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: "en_AE" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:width", content: String(SOCIAL_IMAGE_WIDTH) },
      { property: "og:image:height", content: String(SOCIAL_IMAGE_HEIGHT) },
      { property: "og:image:alt", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

// Anything behind a sign-in, or a personal link, stays out of the index.
export const noindexHead = (title) => ({
  meta: [
    { title },
    { name: "robots", content: "noindex, nofollow" },
  ],
});

// Only claims that are true of the team: who it is, where it is based and what
// it competes in. No ratings, awards or rankings are asserted.
export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["SportsOrganization", "SportsTeam"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "Enjaz Racing",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: SOCIAL_IMAGE,
        width: SOCIAL_IMAGE_WIDTH,
        height: SOCIAL_IMAGE_HEIGHT,
      },
      description:
        "Enjaz Racers is a STEM Racing team based in Dubai, United Arab Emirates. The team designs, manufactures and races a miniature competition car, and has competed at STEM Racing Nationals 2026.",
      sport: "STEM Racing",
      foundingLocation: {
        "@type": "Place",
        name: "Dubai, United Arab Emirates",
      },
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates",
      },
      knowsAbout: [
        "STEM Racing",
        "Motorsport engineering",
        "Aerodynamics",
        "CAD and simulation",
        "Manufacturing",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}