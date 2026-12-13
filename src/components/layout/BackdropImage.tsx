import Image from "next/image";
import backdrop from "@/assets/images/about_bg.jpg";

/** Dimmed, fixed full-screen photo used behind the About and Contact pages. */
export function BackdropImage({ dim = "default" }: { dim?: "default" | "strong" }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Image
        src={backdrop}
        alt=""
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        className={`object-cover ${dim === "strong" ? "brightness-40" : "brightness-45"}`}
      />
    </div>
  );
}
