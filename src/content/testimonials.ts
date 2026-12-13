import type { Testimonial } from "@/types/content";
import bobaboyLogo from "@/assets/images/clients/bobaboy_logo.jpg";
import vivantLogo from "@/assets/images/clients/vivant_logo.png";
import pilgrimLogo from "@/assets/images/clients/pilgrim_logo.png";

export const testimonials: Testimonial[] = [
  {
    client: "Boba Boy Panorama",
    location: "Panorama, Surrey, BC",
    logo: bobaboyLogo,
    quote:
      "Very Rare Films captured our store's energy with unbelievable precision. The cinematic pacing and color grading blew our expectations out of the water.",
  },
  {
    client: "Vivant Dental",
    location: "Panorama, Surrey, BC",
    logo: vivantLogo,
    quote:
      "The header film crafted for our website landing page immediately sets a warm, ambient tone for visiting patients. Working together was seamless.",
  },
  {
    client: "Pilgrim Church Vancouver",
    location: "Vancouver, BC",
    logo: pilgrimLogo,
    quote:
      "The subtle background visuals produced for our website home page perfectly capture the warmth and community of our church space.",
  },
];
