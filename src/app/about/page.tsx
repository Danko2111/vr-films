import type { Metadata } from "next";
import Image from "next/image";
import { CinematicBackdrop } from "@/components/layout/CinematicBackdrop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, PageTitle } from "@/components/ui/Typography";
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
      <CinematicBackdrop />
      <main className="relative z-10">
        <Container
          as="section"
          className="grid items-start gap-12.5 pt-45 pb-35 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
        >
          <div className="relative aspect-4/5 w-full translate-z-0 overflow-hidden rounded-xl border border-line bg-ink-raised">
            <Image
              src={about.portrait}
              alt={about.portraitAlt}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="media-locked object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <Eyebrow>Background &amp; Focus</Eyebrow>
              <PageTitle className="mt-3 mb-2 text-[clamp(2.5rem,4.5vw,4rem)]">About Me</PageTitle>
            </div>

            <div className="space-y-6 text-[1.05rem] leading-[1.8] text-muted [&_strong]:font-bold [&_strong]:text-white">
              <p>
                I&apos;m <strong>{about.ownerName}</strong>, a freelance videographer and filmmaker
                operating under <strong>{siteConfig.name}</strong>. My interest in filmmaking started
                back in the early 2010s, inspired by watching video game montages and creating them
                myself. What began as a fascination with how those videos were put together grew
                into a passion for creating content that people genuinely enjoy. My main strength
                lies in post-production and editing. Whether it&apos;s a corporate promotional video
                or a social media short, my focus is simply on bringing your vision to life.
              </p>
              <p>
                I provide videography services across the Lower Mainland. Operating solo allows me
                to stay flexible on set and keep communication direct, making the entire process
                smooth and efficient. I am always looking forward to improving my skills, expanding
                my portfolio, and taking on new projects. Let&apos;s make something very rare
                together.
              </p>
            </div>

            <ProfileDetails details={about.details} />
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
