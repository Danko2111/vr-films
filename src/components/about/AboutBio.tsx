import { about } from "@/content/about";

/**
 * The About body copy. Capped at a comfortable reading width (roughly 55–65
 * characters per line) no matter how wide its column is.
 */
export function AboutBio({ className = "" }: { className?: string }) {
  return (
    <div
      className={`max-w-[30rem] space-y-5 text-[1.05rem] leading-[1.8] text-white/65 ${className}`}
    >
      {about.bio.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>
  );
}
