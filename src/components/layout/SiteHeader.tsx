"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useState, type MouseEvent } from "react";
import { mainNav, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import logo from "@/assets/images/logo.png";

const SCROLLED_AFTER_PX = 40;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  const lenis = useLenis(({ scroll }) => {
    setScrolled(scroll > SCROLLED_AFTER_PX);
  });

  // The home page header starts transparent over the hero and frosts on
  // scroll or hover; inner pages always use the frosted bar.
  const surface = isHome
    ? scrolled
      ? "border-line bg-ink/40 backdrop-blur-lg"
      : "border-transparent bg-transparent hover:border-line hover:bg-ink/40 hover:backdrop-blur-lg"
    : "border-line bg-ink/60 backdrop-blur-lg";

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    event.preventDefault();
    lenis?.scrollTo(0, { duration: 1.5 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-header items-center border-b transition-[background-color,backdrop-filter,border-color] duration-400 ${surface}`}
    >
      <Container className="flex items-center justify-between">
        <Link href="/" onClick={handleLogoClick} className="flex items-center">
          <Image
            src={logo}
            alt={siteConfig.name}
            preload
            className="media-locked h-9 w-auto"
            sizes="120px"
          />
        </Link>

        <nav aria-label="Main">
          <ul className="flex gap-1 sm:gap-7">
            {mainNav.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded px-2 py-2 text-xs font-medium tracking-[1.5px] uppercase transition-colors duration-300 hover:text-white sm:px-3.5 sm:text-sm ${
                      active ? "text-white" : "text-muted"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
