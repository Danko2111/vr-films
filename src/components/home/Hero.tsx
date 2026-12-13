import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative flex h-svh w-full items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="media-locked absolute inset-0 size-full object-cover brightness-75"
      >
        <source src="/videos/showreel.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="absolute inset-0 bg-black/35" />

      <h1 className="relative z-10 px-6 text-center font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold tracking-[2px] uppercase select-none [text-shadow:0_10px_30px_rgb(0_0_0/0.5)]">
        {siteConfig.name}
      </h1>

      <div
        aria-hidden
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 select-none"
      >
        <div className="flex animate-scroll-cue flex-col items-center gap-2 text-[0.7rem] tracking-[3px] text-white/60 uppercase">
          Scroll
          <span className="h-[35px] w-px bg-linear-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
