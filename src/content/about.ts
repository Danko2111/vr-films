import type { ProfileDetail } from "@/types/content";
import portrait from "@/assets/images/about.jpg";

export const about = {
  ownerName: "Ethan de Souza",
  portrait,
  portraitAlt: "Ethan de Souza, Very Rare Films",
  /** Body copy, one string per paragraph. The intro sentence is the page heading. */
  bio: [
    "My interest in filmmaking started back in the early 2010s, inspired by watching video game montages and creating them myself. What began as a fascination with how those videos were put together grew into a passion for creating content that people genuinely enjoy. My main strength lies in post-production and editing. Whether it’s a corporate promotional video or a social media short, my focus is simply on bringing your vision to life.",
    "I provide videography services across the Lower Mainland. Operating solo allows me to stay flexible on set and keep communication direct, making the entire process smooth and efficient. I am always looking forward to improving my skills, expanding my portfolio, and taking on new projects. Let’s make something very rare together.",
  ],
  details: [
    { label: "Location", value: "Lower Mainland, BC" },
    { label: "Specialization", value: "Videography & Editing" },
    { label: "Services", value: "Commercial & Social Film" },
  ] satisfies ProfileDetail[],
};
