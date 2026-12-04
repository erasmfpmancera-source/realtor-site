// components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-cream/95 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          className={`font-serif text-lg tracking-tight transition-colors sm:text-xl ${
            solid ? "text-navy" : "text-white"
          }`}
        >
          {site.agentName}
          <span className="ml-2 hidden align-middle text-[9px] font-sans font-semibold uppercase tracking-[0.25em] text-gold sm:inline">
            {site.brokerage}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  solid ? "text-navy/75" : "text-white/85"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={site.phoneHref}
          className={`btn btn-sm hidden md:inline-flex ${
            solid ? "btn-primary" : "btn-light"
          }`}
        >
          {site.phone}
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden ${
            solid
              ? "border-navy/15 text-navy"
              : "border-white/30 text-white"
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-black/5 bg-cream md:hidden">
          <ul className="container-x flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-black/5 py-4 text-sm font-medium text-navy/80"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-x py-6">
            <a
              href={site.phoneHref}
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}