"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { business, img, nav } from "@/lib/content";
import { Container, TextLink, cn } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Transparent over the hero photo; turns solid cream once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        solid ? "border-line bg-cream/95 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-6 transition-[height] duration-500",
          solid ? "h-16 sm:h-[76px]" : "h-[84px] sm:h-[100px]",
        )}
      >
        {/* The logo artwork has a black ground; over the photo it is slightly see-through, like smoked glass. */}
        <a href="#top" aria-label={business.name} className="shrink-0">
          <Image
            src={img.logo}
            alt={business.name}
            width={600}
            height={164}
            priority
            className={cn("w-auto transition-[height,opacity] duration-500", solid ? "opacity-100" : "opacity-80", solid ? "h-[30px] sm:h-[38px]" : "h-[38px] sm:h-[48px]")}
          />
        </a>

        <nav aria-label="Main" className="hidden gap-6 lg:flex xl:gap-[34px]">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "text-xs leading-none font-normal tracking-[0.18em] uppercase no-underline transition-colors",
                solid ? "text-muted hover:text-ink" : "text-white/85 [text-shadow:0_1px_8px_rgb(0_0_0/0.35)] hover:text-white",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#contact"
            className={cn(
              "hidden items-center gap-2.5 rounded-lg px-6 py-3.5 text-[11px] leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase no-underline transition-colors duration-300 md:inline-flex",
              solid ? "bg-ink text-cream hover:bg-sage" : "bg-[#fbf6ec] text-ink hover:bg-white",
            )}
          >
            Book Demo <span aria-hidden>→</span>
          </a>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-4 w-7" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "absolute left-0 h-0.5 w-7 rounded-full transition-all duration-300",
                    solid ? "bg-ink" : "bg-white shadow-[0_1px_6px_rgb(0_0_0/0.3)]",
                    i === 0 && (open ? "top-[7px] rotate-45" : "top-0"),
                    i === 1 && (open ? "top-[7px] opacity-0" : "top-[7px]"),
                    i === 2 && (open ? "top-[7px] -rotate-45" : "top-[14px]"),
                  )}
                />
              ))}
            </span>
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        className={cn(
          "grid overflow-hidden border-line bg-cream transition-[grid-template-rows] duration-300 lg:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <nav aria-label="Mobile" className="min-h-0" inert={!open}>
          <Container className="flex flex-col py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-serif text-2xl font-normal no-underline last:border-0"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 mb-2 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2.5 rounded-lg bg-ink px-6 py-3.5 text-[11px] leading-none font-medium tracking-[0.2em] text-cream uppercase no-underline md:hidden"
              >
                Book Demo <span aria-hidden>→</span>
              </a>
              <TextLink href={business.phoneHref}>Call Now · {business.phone}</TextLink>
            </div>
          </Container>
        </nav>
      </div>
    </header>
  );
}
