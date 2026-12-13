import type { Work } from "@/types/content";
import bobaboy from "@/assets/images/works/bobaboy.png";
import vivant from "@/assets/images/works/vivant.png";
import pilgrim from "@/assets/images/works/pilgrim.png";
import lasertag from "@/assets/images/works/lasertag.png";
import halloween from "@/assets/images/works/halloween.png";

export const works: Work[] = [
  {
    slug: "boba-boy-panorama",
    title: "Boba Boy Panorama",
    category: "Commercial Campaign",
    year: 2025,
    youtubeId: "qmPfmlFnJ4A",
    poster: bobaboy,
    previewSrc: "/videos/bobaboy.mp4",
    featured: true,
  },
  {
    slug: "vivant-dental",
    title: "Vivant Dental",
    category: "Cinematic Brand Showcase",
    year: 2026,
    youtubeId: "sJs4Li-Cfa4",
    poster: vivant,
    previewSrc: "/videos/vivant.mp4",
    featured: true,
  },
  {
    slug: "pilgrim-church-vancouver",
    title: "Pilgrim Church Vancouver",
    category: "Community Spot",
    year: 2026,
    youtubeId: "IvV0WYbTlAY",
    poster: pilgrim,
    previewSrc: "/videos/pilgrim.mp4",
    featured: true,
  },
  {
    slug: "laser-tag",
    title: "Nu-Zone Laser Tag",
    category: "Action Commercial",
    year: 2025,
    youtubeId: "gCjRBbYkJUk",
    poster: lasertag,
    previewSrc: "/videos/lasertag.mp4",
    featured: true,
  },
  {
    slug: "halloween-community-festival",
    title: "Halloween Community Festival",
    category: "Event Highlight",
    year: 2025,
    youtubeId: "RwQ4-TV4jHk",
    poster: halloween,
    previewSrc: "/videos/halloween.mp4",
    featured: false,
  },
];

export const featuredWorks = works.filter((work) => work.featured);
