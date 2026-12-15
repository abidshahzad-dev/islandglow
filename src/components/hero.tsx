import { getImageProps } from "next/image";
import heroWide from "@/assets/hero-sun.jpg";
import heroPortrait from "@/assets/hero-sun-portrait.jpg";
import { business } from "@/lib/content";

// Full-screen photo with the headline and booking button laid over it; the
// header sits transparently on top (see header.tsx).
// Art direction: screens wider than tall (laptops, desktops, landscape tablets)
// get the wide photo; tall screens (phones, portrait tablets) get the portrait one.
export function Hero() {
  const common = {
    alt: "Woman with a golden glow basking in the sun beside palm-leaf shadows",
    sizes: "100vw",
    fill: true,
    priority: true,
  };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: heroWide });
  const {
    props: { srcSet: portraitSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: heroPortrait });

  return (
    <section aria-label="Welcome" className="relative isolate flex h-svh min-h-[600px] items-end overflow-hidden bg-[#3a2a1f] sm:min-h-[680px] lg:min-h-[640px]">
      <picture>
        <source media="(orientation: landscape)" srcSet={wideSrcSet} />
        <source media="(orientation: portrait)" srcSet={portraitSrcSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...imgProps} className="-z-20 object-cover object-[30%_50%] landscape:object-[35%_30%]" />
      </picture>
      {/* Warm shade so the light text reads over the photo: darker at the top (header) and bottom-left (headline). */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-transparent via-30% to-[#2a1a10]/70" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#2a1a10]/55 via-[#2a1a10]/10 via-50% to-transparent lg:block" />

      <div className="mx-auto w-[min(1200px,90vw)] pb-14 sm:pb-20 lg:pb-[12vh]">
        <h1 className="font-serif text-[clamp(52px,14vw,72px)] leading-[0.98] font-light text-[#fbf6ec] [text-shadow:0_2px_24px_rgb(0_0_0/0.25)] sm:text-[clamp(64px,9vw,88px)] lg:text-[clamp(72px,7vw,112px)]">
          It&apos;s endless
          <br />
          <em className="text-[#9fd8cf] italic">summer</em>
        </h1>

        <span aria-hidden className="mt-6 mb-7 block h-px w-36 bg-gradient-to-r from-[#fbf6ec]/90 to-transparent sm:mt-8 sm:mb-9 sm:w-48" />

        <p className="mb-8 hidden max-w-md text-[17px] text-[#fbf6ec]/90 lg:block">Always sunshine &amp; smiles at Island Glow!</p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href="#contact"
            className="inline-flex items-center gap-4 rounded-xl bg-[#fbf6ec] px-9 py-[18px] text-[13px] leading-none font-medium tracking-[0.26em] text-ink uppercase no-underline shadow-[0_10px_30px_rgb(0_0_0/0.18)] transition-colors duration-300 hover:bg-white sm:px-12 sm:py-5 sm:text-sm"
          >
            Book Demo
            <span aria-hidden className="text-lg leading-none tracking-normal">
              →
            </span>
          </a>
          <a
            href={business.phoneHref}
            className="text-xs leading-none font-medium tracking-[0.2em] text-[#fbf6ec] uppercase underline decoration-[#fbf6ec]/50 underline-offset-[6px] transition-colors hover:decoration-[#fbf6ec]"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
