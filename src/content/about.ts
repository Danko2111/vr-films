import type { ProfileDetail } from "@/types/content";
import portrait from "@/assets/images/about.jpg";

export const about = {
  ownerName: "Ethan de Souza",
  portrait,
  portraitAlt: "Ethan de Souza, Very Rare Films",
  details: [
    { label: "Location", value: "Lower Mainland, BC" },
    { label: "Specialization", value: "Videography & Editing" },
    { label: "Services", value: "Commercial & Social Film" },
  ] satisfies ProfileDetail[],
};
