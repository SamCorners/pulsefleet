"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./logo";
import { ButtonLink } from "@/components/ui/button";
import { industries } from "@/lib/data/industries";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close dropdown on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200",
        scrolled || mobileOpen ? "border-line bg-white/95 shadow-[0_1px_0_rgb(15_23_42/0.02)] backdrop-blur" : "border-transparent bg-white",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-heading focus:shadow">
        Skip to content
      </a>
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-6">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) =>
            "hasMenu" in l ? (
              <li
                key={l.label}
                ref={menuRef}
                className="relative"
                onMouseEnter={() => setMenuOpen(true)}
                onMouseLeave={() => setMenuOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="solutions-menu"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-heading/80 hover:text-heading"
                >
                  {l.label}
                  <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform", menuOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      id="solutions-menu"
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-2"
                    >
                      <div className="rounded-xl border border-line bg-white p-2 shadow-float">
                        <ul>
                          {industries.map((ind) => (
                            <li key={ind.id}>
                              <Link
                                href={`/solutions/${ind.slug}`}
                                onClick={() => setMenuOpen(false)}
                                className="group flex items-start gap-3 rounded-lg p-3 hover:bg-surface"
                              >
                                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand">
                                  <ind.icon aria-hidden className="h-[18px] w-[18px]" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-heading">{ind.name}</span>
                                  <span className="block text-[13px] leading-snug text-body">{ind.headline}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href="/#solutions"
                          onClick={() => setMenuOpen(false)}
                          className="mt-1 flex items-center justify-between rounded-lg bg-surface px-3 py-2.5 text-[13px] font-semibold text-heading hover:text-brand"
                        >
                          Compare all industries <ArrowRight aria-hidden className="h-4 w-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={l.label}>
                <Link href={l.href} className="rounded-md px-3 py-2 text-sm font-medium text-heading/80 hover:text-heading">
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <ButtonLink href="/#book-demo" size="sm" className="hidden sm:inline-flex">
            Book a Demo
          </ButtonLink>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg text-heading hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 64px)" }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <div className="container-page py-4">
              <ul className="space-y-1">
                {navLinks
                  .filter((l) => !("hasMenu" in l))
                  .map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-3 text-base font-medium text-heading hover:bg-surface">
                        {l.label}
                      </Link>
                    </li>
                  ))}
              </ul>
              <p className="mt-5 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Solutions</p>
              <ul className="mt-2 grid gap-1">
                {industries.map((ind) => (
                  <li key={ind.id}>
                    <Link
                      href={`/solutions/${ind.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-heading hover:bg-surface"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand">
                        <ind.icon aria-hidden className="h-4 w-4" />
                      </span>
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/#book-demo" onClick={() => setMobileOpen(false)} className="mt-6 w-full" size="lg">
                Book a Demo
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
