"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useCallback, useState, type MouseEvent } from "react";
import { mainNav, siteConfig } from "@/config/site";
import logo from "@/assets/images/logo.png";
import { MobileMenu, MobileMenuButton } from "./MobileMenu";

/** Only start hiding once the visitor has scrolled past the header itself. */
const HIDE_AFTER_PX = 85;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [hidden, setHidden] = useState(false);

  // The menu remembers which page it was opened on, so navigating closes it.
  const [menuOpenOn, setMenuOpenOn] = useState<string | null>(null);
  const menuOpen = menuOpenOn === pathname;
  const closeMenu = useCallback(() => setMenuOpenOn(null), []);
  const toggleMenu = () => setMenuOpenOn(menuOpen ? null : pathname);

  // Transparent header that slides away while scrolling down and returns on
  // any upward scroll. It's always shown at the top of the page.
  const lenis = useLenis(({ scroll, direction }) => {
    if (scroll <= HIDE_AFTER_PX) setHidden(false);
    else if (direction === 1) setHidden(true);
    else if (direction === -1) setHidden(false);
  });

  const visible = menuOpen || !hidden;

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (!isHome) return;
    event.preventDefault();
    lenis?.scrollTo(0, { duration: 1.5 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-header items-center transition-transform duration-500 ease-out-expo ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Full width: logo and links sit near the screen edges, not in the site column. */}
        <div className="flex w-full items-center justify-between px-6 lg:px-8">
          <Link href="/" onClick={handleLogoClick} className="flex items-center">
            <Image
              src={logo}
              alt={siteConfig.name}
              preload
              className="media-locked h-9 w-auto drop-shadow-[0_1px_6px_rgb(0_0_0/0.6)]"
              sizes="120px"
            />
          </Link>

          <nav aria-label="Main" className="hidden [text-shadow:0_1px_8px_rgb(0_0_0/0.7)] md:block">
            <ul className="flex gap-7">
              {mainNav.map(({ label, href }) => {
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded px-3.5 py-2 text-sm font-medium tracking-[1.5px] uppercase transition-colors duration-300 hover:text-white ${
                        active ? "text-white" : "text-white/80"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <MobileMenuButton open={menuOpen} onToggle={toggleMenu} />
        </div>
      </header>

      <MobileMenu open={menuOpen} pathname={pathname} onClose={closeMenu} />
    </>
  );
}
