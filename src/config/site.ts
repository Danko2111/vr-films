export const siteConfig = {
  name: "Very Rare Films",
  shortName: "Very Rare",
  tagline: "Videography & Film Production",
  description:
    "Very Rare Films is a Vancouver-based videography and film production studio creating commercial, brand, and event films across the Lower Mainland.",
  url: "https://veryrare.ca",
  email: "contact@veryrare.ca",
  instagram: {
    handle: "veryrare_films",
    url: "https://instagram.com/veryrare_films",
  },
  city: "Vancouver, BC",
  region: "Lower Mainland, BC",
  timeZone: "America/Vancouver",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Works", href: "/works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
