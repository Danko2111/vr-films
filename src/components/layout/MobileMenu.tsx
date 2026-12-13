"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect } from "react";
import { mainNav, siteConfig } from "@/config/site";

const MENU_ID = "mobile-menu";

/** Two-line icon that morphs into an X. Hidden from tablet width up. */
export function MobileMenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const line = "absolute left-0 block h-px w-6 bg-white transition-transform duration-300 ease-out-expo";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={MENU_ID}
      aria-label={open ? "Close menu" : "Open menu"}
      className="relative -mr-2 flex size-10 cursor-pointer items-center justify-center drop-shadow-[0_1px_4px_rgb(0_0_0/0.7)] md:hidden"
    >
      <span className="relative block h-3 w-6">
        <span className={`${line} top-0 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
        <span className={`${line} bottom-0 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
      </span>
    </button>
  );
}

type MobileMenuProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

/** Full-screen navigation overlay for small screens. */
export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const lenis = useLenis();

  // Freeze the page behind the menu and close on Escape.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
    };
  }, [open, lenis, onClose]);

  return (
    <div
      id={MENU_ID}
      inert={!open}
      className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink/95 px-6 pt-[calc(var(--spacing-header)+3rem)] pb-10 backdrop-blur-xl transition-opacity duration-400 md:hidden ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col gap-2">
          {mainNav.map(({ label, href }, index) => {
            const active = pathname === href;
            return (
              <li
                key={href}
                style={{ transitionDelay: open ? `${100 + index * 60}ms` : "0ms" }}
                className={`transition-[opacity,translate] duration-600 ease-out-expo ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <Link
                  href={href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`block py-2 text-5xl font-extrabold tracking-[-0.02em] uppercase transition-colors ${
                    active ? "text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex flex-col gap-2 border-t border-line pt-6 text-sm tracking-[1px] text-muted uppercase">
        <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
          {siteConfig.email}
        </a>
        <a
          href={siteConfig.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          Instagram
        </a>
      </div>
    </div>
  );
}
