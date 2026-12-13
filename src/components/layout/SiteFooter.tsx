import Link from "next/link";
import { cacheLife } from "next/cache";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StudioClock } from "./StudioClock";

type SiteFooterProps = {
  /** Show the oversized "Get in touch" call to action above the links. */
  showCta?: boolean;
};

export function SiteFooter({ showCta = true }: SiteFooterProps) {
  const links = <FooterLinks separated={showCta} />;

  return (
    <footer
      className={`relative z-10 border-t border-line bg-ink pb-15 ${showCta ? "pt-35" : "pt-25"}`}
    >
      <Container>
        {showCta ? (
          <>
            <Reveal className="mb-30 text-center @container">
              <p className="mb-6 text-sm font-bold tracking-[3px] uppercase">
                Let&apos;s make something very rare
              </p>
              {/* Sized in container units so the words span the footer's full width
                  (the text measures ~6.72em wide in this font and tracking). */}
              <Link
                href="/contact"
                className="block text-[14.6cqw] leading-[0.95] font-extrabold tracking-[-0.02em] whitespace-nowrap uppercase transition duration-400 hover:scale-[1.02] hover:text-[#d0d0d0]"
              >
                Get in touch
              </Link>
            </Reveal>
            <Reveal offset={40}>{links}</Reveal>
          </>
        ) : (
          links
        )}
      </Container>
    </footer>
  );
}

function FooterLinks({ separated }: { separated: boolean }) {
  return (
    <>
      <div
        className={`grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr] ${separated ? "border-t border-line pt-10" : ""}`}
      >
        <FooterColumn title={siteConfig.name}>
          <p className="text-sm leading-relaxed tracking-[1px] text-muted uppercase">
            {siteConfig.city} | <StudioClock />
          </p>
        </FooterColumn>

        <FooterColumn title="Social">
          <FooterLink href={siteConfig.instagram.url} external>
            Instagram
          </FooterLink>
        </FooterColumn>

        <FooterColumn title="Contact">
          <FooterLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</FooterLink>
        </FooterColumn>
      </div>

      <p className="mt-15 text-xs tracking-[1.5px] text-muted uppercase">
        ©<CopyrightYear /> {siteConfig.name}
      </p>
    </>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-xs font-bold tracking-[2px] uppercase">{title}</h2>
      {children}
    </div>
  );
}

function FooterLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="text-sm tracking-[1px] text-muted uppercase transition-colors duration-300 hover:text-white"
    >
      {children}
    </a>
  );
}

/** Year is computed at build time and refreshed daily, keeping pages static. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
