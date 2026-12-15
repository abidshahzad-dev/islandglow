"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { business, img, nav } from "@/lib/content";
import { Container, TextLink, cn } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6 sm:h-[76px]">
        <a href="#top" className="shrink-0" aria-label={business.name}>
          <Image src={img.logo} alt={business.name} width={600} height={164} priority className="h-[34px] w-auto sm:h-[42px]" />
        </a>

        <nav aria-label="Main" className="hidden gap-6 lg:flex xl:gap-[34px]">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs leading-none font-normal tracking-[0.18em] text-muted uppercase no-underline transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Hidden on small laptops (lg) where the nav needs the room; the button and menu still give access. */}
          <span className="hidden sm:block lg:hidden xl:block">
            <TextLink href={business.phoneHref}>Call Now</TextLink>
          </span>
          <a
            href="#contact"
            className="inline-block border border-ink bg-ink px-4 py-3 text-[11px] leading-none font-medium tracking-[0.18em] whitespace-nowrap text-cream uppercase no-underline transition-colors duration-300 hover:bg-transparent hover:text-ink sm:px-6 sm:py-3.5"
          >
            Book Demo
          </a>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6" aria-hidden>
              <span className={cn("absolute left-0 h-px w-6 bg-ink transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 h-px w-6 bg-ink transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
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
            <TextLink href={business.phoneHref} className="mt-4 mb-2 self-start sm:hidden">
              Call Now · {business.phone}
            </TextLink>
          </Container>
        </nav>
      </div>
    </header>
  );
}
