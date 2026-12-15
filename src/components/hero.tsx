import Image from "next/image";
import heroImage from "@/assets/hero-sun.jpg";
import { business } from "@/lib/content";
import { Label, TextLink } from "./ui";

export function Hero() {
  return (
    <section aria-label="Welcome" className="relative">
      <div className="relative h-[62vh] min-h-[380px] sm:h-[min(80vh,760px)] sm:min-h-[480px] lg:h-[min(88vh,820px)] lg:min-h-[520px]">
        <Image
          src={heroImage}
          alt="Woman with a golden glow basking in the sun beside palm-leaf shadows"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[40%_25%]"
        />
      </div>
      <div className="bg-cream px-[5vw] pt-11 sm:absolute sm:bottom-[-60px] sm:left-[max(5vw,calc((100vw-1200px)/2))] sm:w-[calc(100%-10vw)] sm:max-w-[520px] sm:px-12 sm:pt-12 sm:pb-11 lg:px-[60px] lg:pt-14 lg:pb-[52px]">
        <Label>hello golden GLOW!</Label>
        <h1 className="mb-5 text-[clamp(48px,6.4vw,88px)]">
          It&apos;s endless <em className="text-sage">summer</em>
        </h1>
        <p className="text-[17px] text-muted">Always sunshine &amp; smiles at Island Glow!</p>
        <div className="mt-[34px] flex flex-wrap gap-x-[34px] gap-y-5">
          <TextLink href={business.phoneHref}>Call Now</TextLink>
          <TextLink href="#contact">Book an Appointment</TextLink>
        </div>
      </div>
    </section>
  );
}
