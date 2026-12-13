import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Eyebrow, PageTitle } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${siteConfig.name}. Get in touch about commercial, brand, or event videography.`,
};

export default function ContactPage() {
  const mailto = `mailto:${siteConfig.email}`;

  return (
    <>
      <main>
        {/*
          Mirrors the home hero: a full-height showreel panel with the headline
          set over it, beside a solid slate panel holding the form. Full screen
          height on desktop, so the footer starts below the fold.
        */}
        <section className="grid grid-cols-1 lg:min-h-svh lg:grid-cols-2">
          <div className="relative flex min-h-[75svh] items-end overflow-hidden lg:min-h-svh lg:items-center">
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
            <div aria-hidden className="absolute inset-0 bg-black/45" />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/80 to-transparent"
            />

            <div className="relative z-10 flex w-full flex-col gap-6 px-6 pt-40 pb-12 sm:px-10 lg:px-16 lg:pt-[calc(var(--spacing-header)+2rem)] lg:pb-16">
              <div>
                <Eyebrow>Get in touch</Eyebrow>
                <PageTitle className="mt-3 text-[clamp(3rem,7vw,7rem)] leading-[0.92] [text-shadow:0_10px_30px_rgb(0_0_0/0.5)]">
                  Ready to
                  <br />
                  start?
                </PageTitle>
              </div>
              <p className="max-w-md text-[1.05rem] leading-[1.7] text-white/75">
                Have a project in mind, a creative inquiry, or just want to say
                hello? Fill out the form or reach out directly.
              </p>

              <ul className="flex flex-col gap-3 text-[0.95rem] tracking-[0.5px] text-white/75">
                <li>
                  <a
                    href={mailto}
                    className="group inline-flex items-center gap-3 text-lg font-bold text-white transition-colors duration-300 hover:text-highlight"
                  >
                    <MailIcon />
                    {siteConfig.email}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <PinIcon />
                  {siteConfig.region}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-center bg-ink px-6 py-16 sm:px-10 lg:px-16 lg:pt-[calc(var(--spacing-header)+2rem)]">
            <div className="w-full max-w-xl">
              <Eyebrow>Send a message</Eyebrow>
              <ContactForm className="mt-8" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter showCta={false} />
    </>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden
      className="size-4.5 shrink-0 fill-current"
    >
      <path d="M2.5 4h15A1.5 1.5 0 0 1 19 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 1 14.5v-9A1.5 1.5 0 0 1 2.5 4zm.4 1.8v.3L10 10.6l7.1-4.5v-.3H2.9zm14.2 2.4-6.6 4.2a1 1 0 0 1-1 0L2.9 8.2v6h14.2v-6z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden
      className="size-4.5 shrink-0 fill-current"
    >
      <path d="M10 1.5a6 6 0 0 0-6 6c0 4.4 6 11 6 11s6-6.6 6-11a6 6 0 0 0-6-6zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z" />
    </svg>
  );
}
