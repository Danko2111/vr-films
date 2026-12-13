import type { StaticImageData } from "next/image";

export type Work = {
  slug: string;
  title: string;
  category: string;
  year: number;
  /** YouTube video id for the full film, played in the lightbox. */
  youtubeId: string;
  /** Still frame shown before the hover preview plays. */
  poster: StaticImageData;
  /** Short muted loop served from /public, played on hover. */
  previewSrc: string;
  /** Shown as a full-width panel on the home page. */
  featured: boolean;
};

export type Testimonial = {
  client: string;
  /** Neighbourhood and/or city shown under the client name. */
  location: string;
  logo: StaticImageData;
  quote: string;
};

export type ProfileDetail = { label: string; value: string };
