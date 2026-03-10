"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function scrollToHash(href: string) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "mt-4 flex items-center justify-between rounded-2xl px-4 py-3",
            "backdrop-blur-xl transition",
            scrolled
              ? "bg-surface-strong ring-1 ring-stroke shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9)]"
              : "bg-white/0 ring-1 ring-white/10",
          )}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash("#home");
              setOpen(false);
            }}
            className="flex items-center gap-2"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_0_6px_rgba(216,177,106,0.16)]" />
            </span>
            <div className="leading-tight">
              <div className="font-[var(--font-display)] text-base tracking-wide text-cream">
                Aurora Café
              </div>
              <div className="text-[11px] tracking-[0.22em] text-cream/60">
                RESTAURANT • COFFEE
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(l.href);
                }}
                className="text-sm text-cream/75 transition hover:text-cream"
              >
                {l.label}
              </a>
            ))}
            <Button
              href="#reserve"
              onClick={(e) => {
                e?.preventDefault?.();
                scrollToHash("#reserve");
              }}
              className="px-5 py-2.5 text-sm"
            >
              Reserve Table
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl",
              "bg-white/5 ring-1 ring-white/10 text-cream/90 backdrop-blur-xl transition hover:bg-white/8",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed left-0 right-0 top-0 z-50 mx-auto mt-[88px] w-[min(720px,calc(100%-2rem))] rounded-2xl bg-surface-strong ring-1 ring-stroke backdrop-blur-xl md:hidden"
            >
              <div className="px-5 py-4">
                <div className="grid gap-2">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHash(l.href);
                        setOpen(false);
                      }}
                      className="rounded-xl px-3 py-3 text-sm text-cream/85 transition hover:bg-white/5 hover:text-cream"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
                <div className="mt-4">
                  <Button
                    href="#reserve"
                    onClick={(e) => {
                      e?.preventDefault?.();
                      scrollToHash("#reserve");
                      setOpen(false);
                    }}
                    className="w-full justify-center"
                  >
                    Reserve Table
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

