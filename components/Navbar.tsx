"use client";

import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const links = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
  { label: "Technology", href: "/#technology" },
];

const sectionLinks = [
  { label: "Overview", href: "/#services" },
  { label: "Service Areas", href: "/#capabilities" },
  { label: "Our Products", href: "/#products" },
  { label: "How We Deliver", href: "/#approach" },
  { label: "Working With Us", href: "/#about" },
  { label: "Technology", href: "/#technology" },
  { label: "Clients", href: "/#clients" },
  { label: "Contact", href: "/#contact" },
];

const exploreLinks = sectionLinks.filter((link) =>
  !["Working With Us", "Technology", "Contact"].includes(link.label),
);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);
  const exploreButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!exploreOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!exploreRef.current?.contains(event.target as Node)) setExploreOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExploreOpen(false);
        exploreButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [exploreOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/95 px-3 backdrop-blur-xl sm:px-6">
      <div className="relative mx-auto max-w-[1280px] bg-white/90 text-ink">
        <div className="flex h-[68px] items-center justify-between px-4 sm:px-5">
          <a
            href="/#top"
            className="flex items-center text-ink"
            aria-label="Cunnectit home"
          >
            <BrandLogo />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink/85 transition hover:text-coral"
              >
                {link.label}
              </a>
            ))}
            <div ref={exploreRef} className="relative" onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setExploreOpen(false);
            }}>
              <button ref={exploreButton} type="button" aria-expanded={exploreOpen}
                aria-controls="explore-navigation" onClick={() => setExploreOpen((value) => !value)}
                className="flex items-center gap-2 rounded-lg py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink/85 transition hover:text-coral focus-visible:outline-2 focus-visible:outline-coral">
                Explore <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={`size-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {exploreOpen && <div id="explore-navigation" className="absolute right-0 top-full mt-2 grid w-60 gap-1 rounded-2xl border border-line bg-white p-2 shadow-xl">
                {exploreLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setExploreOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-ink transition hover:bg-cream hover:text-coral focus-visible:bg-cream focus-visible:outline-2 focus-visible:outline-coral">{link.label}</a>)}
              </div>}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/contact"
              className="hidden rounded-xl bg-lime px-5 py-3 text-xs font-bold text-white transition hover:bg-ink hover:text-white sm:block"
            >
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className={`relative z-10 grid size-11 place-items-center rounded-xl border text-ink transition lg:hidden ${
                open ? "border-coral bg-cream" : "border-ink/15 bg-white"
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-50 grid max-h-[calc(100dvh-80px)] gap-1 overflow-y-auto rounded-b-2xl border border-line bg-white p-3 shadow-2xl shadow-black/10 lg:hidden"
            aria-label="Mobile navigation"
          >
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-ink/70 transition hover:bg-cream hover:text-coral"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-lime px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-ink hover:text-white sm:hidden"
            >
              Start a project
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
