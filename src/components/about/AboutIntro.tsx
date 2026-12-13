import { about } from "@/content/about";
import { siteConfig } from "@/config/site";

/** The intro sentence, used as the About page heading. Size comes from the caller. */
export function AboutIntro({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`font-extrabold tracking-[-0.03em] text-balance ${className}`}
    >
      I&apos;m {about.ownerName}, a freelance videographer and filmmaker
      operating under {siteConfig.name}.
    </h1>
  );
}
