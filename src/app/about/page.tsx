import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Eyebrow } from "@/components/ui/Typography";
import { AboutBio } from "@/components/about/AboutBio";
import { AboutIntro } from "@/components/about/AboutIntro";
import { ProfileDetails } from "@/components/about/ProfileDetails";
import { about } from "@/content/about";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `${about.ownerName} is the videographer and editor behind ${siteConfig.name}, serving the Lower Mainland.`,
};

export default function AboutPage() {
  return (
    <>
      <main>
        {/*
          Same language as the home page: full-bleed media flush to the screen
          edge, beside a near-black panel. On
          desktop the portrait is exactly screen height at its true 4:5 shape (never cropped) and the copy
          takes the remaining width. If the copy runs taller than the screen,
          the portrait stays pinned while it scrolls, so no gap ever shows.
        */}
        <section className="grid grid-cols-1 lg:min-h-svh lg:grid-cols-[auto_minmax(0,1fr)]">
          {/* Inset from the edges; on desktop its top lines up with the text on the right and it fills the
              rest of the screen height, still at its true 4:5 shape. */}
          <div className="p-3 sm:p-4 lg:sticky lg:top-0 lg:self-start lg:p-5 lg:pt-[calc(var(--spacing-header)+2rem)]">
            <div className="relative aspect-4/5 w-full lg:h-[calc(100svh-var(--spacing-header)-3.25rem)] lg:w-auto">
              <Image
                src={about.portrait}
                alt={about.portraitAlt}
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 80svh, 100vw"
                className="media-locked object-cover"
              />
            </div>
          </div>

          <div className="relative flex flex-col gap-14 overflow-hidden bg-ink px-6 py-16 @container sm:px-10 lg:px-16 lg:pt-[calc(var(--spacing-header)+2rem)] lg:pb-16">
            {/* Title spans the full pane; sized in container units so it scales with the pane's width. */}
            <div className="relative">
              <Eyebrow>Background &amp; Focus</Eyebrow>
              <AboutIntro className="mt-5 text-[clamp(1.9rem,6.8cqw,5.1rem)] leading-[1.02] tracking-heading-md" />
            </div>

            {/*
              Body left-aligned under the title, with the details list as its
              own column to the right on wide screens. Narrower screens put
              the list beneath the body.
            */}
            <div className="relative flex flex-1 items-center">
              <div className="flex w-full flex-col gap-10 xl:flex-row xl:items-start xl:gap-24">
                <AboutBio className="xl:flex-1" />
                {/* In the narrow side column each row stacks its label above its value. */}
                <ProfileDetails
                  details={about.details}
                  className="w-full max-w-[30rem] xl:w-60 xl:shrink-0 xl:gap-5 xl:border-t-0 xl:pt-0 xl:[&>div]:flex-col xl:[&>div]:items-start xl:[&>div]:gap-1.5 xl:[&_dd]:text-left"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
