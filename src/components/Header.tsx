"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logo from "../assets/logo.png";

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const [joinMenuOpen, setJoinMenuOpen] = useState(false);

  // Expose the fixed header's live height so sticky elements can sit just below it.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const update = () =>
      root.style.setProperty("--site-header-h", `${header.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/teams", label: "Our Team" },
    { href: "/our-ventures", label: "Our Ventures" },
    { href: "/news", label: "News" },
    { href: "/alumni", label: "Alumni" },
  ];
  const isJoinMenuActive = pathname === "/join-us" || pathname === "/contact";

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black/15 backdrop-blur-[2px]" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-2 px-4 pb-3 pt-3 sm:flex-row sm:gap-8 sm:px-6 sm:pb-4 sm:pt-4">
        <Link href="/" aria-label="Home" className="inline-flex flex-shrink-0 items-center">
          <Image src={logo} alt="Logo" className="h-14 w-auto object-contain sm:h-16" />
        </Link>

        <nav aria-label="Main navigation" className="w-full sm:ml-auto sm:w-auto">
          <ul className="flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold sm:justify-end sm:gap-x-7 sm:text-lg">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "inline-flex px-1 py-1 text-center leading-tight transition-colors sm:whitespace-nowrap",
                      isActive
                        ? "text-white underline decoration-2 underline-offset-4"
                        : "text-white/90 hover:text-brand-hover",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            <li
              className="relative"
              onMouseEnter={() => setJoinMenuOpen(true)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) setJoinMenuOpen(false);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setJoinMenuOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setJoinMenuOpen(false);
                  menuToggleRef.current?.focus();
                }
              }}
            >
              <div className="flex items-center">
                <Link
                  href="/join-us"
                  aria-current={pathname === "/join-us" ? "page" : undefined}
                  onClick={() => setJoinMenuOpen(false)}
                  className={[
                    "inline-flex px-1 py-1 text-center leading-tight transition-colors sm:whitespace-nowrap",
                    isJoinMenuActive
                      ? "text-white underline decoration-2 underline-offset-4"
                      : "text-white/90 hover:text-brand-hover",
                  ].join(" ")}
                >
                  Join Us
                </Link>
                <button
                  ref={menuToggleRef}
                  type="button"
                  aria-label="Show Join Us links"
                  aria-expanded={joinMenuOpen}
                  aria-controls="join-submenu"
                  onClick={() => setJoinMenuOpen((open) => !open)}
                  className="hidden h-7 w-6 items-center justify-center rounded text-white/90 hover:text-brand-hover sm:inline-flex"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>

              <div
                id="join-submenu"
                className={`${joinMenuOpen ? "sm:block" : ""} hidden min-w-[170px] bg-black/90 p-2 backdrop-blur-md sm:absolute sm:right-0 sm:top-full`}
              >
                <Link
                  href="/contact"
                  aria-current={pathname === "/contact" ? "page" : undefined}
                  onClick={() => setJoinMenuOpen(false)}
                  className={[
                    "block px-3 py-2 text-base transition-colors",
                    pathname === "/contact"
                      ? "text-brand-hover"
                      : "text-white hover:text-brand-hover",
                  ].join(" ")}
                >
                  Contact
                </Link>
              </div>
            </li>

            <li className="sm:hidden">
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={[
                  "inline-flex px-1 py-1 text-center leading-tight transition-colors sm:whitespace-nowrap",
                  pathname === "/contact"
                    ? "text-white underline decoration-2 underline-offset-4"
                    : "text-white/90 hover:text-brand-hover",
                ].join(" ")}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto h-[2px] w-full max-w-7xl bg-gradient-to-r from-transparent via-brand/80 to-transparent" />
    </header>
  );
}
