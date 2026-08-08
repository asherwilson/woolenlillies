export const socialLinks = {
  facebook: "https://www.facebook.com/alicia.wilson.3998263?locale=es_LA",
  instagram: "https://www.instagram.com/woolenlillies",
};

export const email = "woolenlillies@gmail.com";

/** Every page on the site, current and planned. Used by the header dropdown. */
export const pages = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "My Story", href: "/my-story" },
  { label: "Journal", href: "/journal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

/** Same pages, grouped into columns for the footer sitemap. */
export const sitemap = [
  {
    heading: "Shop",
    links: [
      { label: "All Collections", href: "/collections" },
      { label: "New Arrivals", href: "/collections/new" },
      { label: "Autumn Collection", href: "/collections/autumn" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "My Story", href: "/my-story" },
      { label: "Journal", href: "/journal" },
      { label: "Gallery", href: "/gallery" },
      { label: "Process", href: "/process" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & Returns", href: "/shipping" },
      { label: "Care Guide", href: "/care" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
];
