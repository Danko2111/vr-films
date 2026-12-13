import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { BackdropImage } from "@/components/layout/BackdropImage";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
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
      <BackdropImage dim="strong" />
      <main className="relative z-10 min-h-[calc(100svh-var(--spacing-header))] pb-30">
        <Container
          as="section"
          className="grid items-start gap-12.5 pt-40 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0"
        >
          <div className="mt-3 flex w-full max-w-[480px] flex-col gap-5">
            <div>
              <Eyebrow>Get in touch</Eyebrow>
              <PageTitle className="mt-3">Ready to start?</PageTitle>
            </div>
            <p className="text-[1.05rem] leading-[1.7] text-muted">
              Have a project in mind, a creative inquiry, or just want to say hello? Fill out the
              form or reach out directly.
            </p>
            <a
              href={mailto}
              className="mt-1 inline-flex w-fit items-center rounded-md border border-line bg-white/8 px-6 py-3.5 text-sm font-bold tracking-[1.5px] uppercase transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15"
            >
              Email directly
            </a>

            <ul className="mt-3 flex flex-col gap-3 text-[0.95rem] tracking-[0.5px] text-muted">
              <li className="flex items-center gap-3">
                <span aria-hidden className="w-5 text-center">✉</span>
                <a href={mailto} className="transition-colors duration-300 hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden className="w-5 text-center">📍</span>
                <span>{siteConfig.region}</span>
              </li>
            </ul>
          </div>

          <ContactForm />
        </Container>
      </main>
      <SiteFooter showCta={false} />
    </>
  );
}
