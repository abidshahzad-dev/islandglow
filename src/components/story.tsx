import Image from "next/image";
import { img } from "@/lib/content";
import { Container, H2, Label, Section } from "./ui";

export function Story() {
  return (
    <Section id="story">
      <Container className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-[110px]">
        <div className="tone relative aspect-[4/5] w-full max-w-[480px] min-w-0 overflow-hidden bg-stone lg:max-w-none">
          <Image src={img.beachHat} alt="Woman relaxing on a tropical beach" fill sizes="(min-width: 1024px) 42vw, 480px" className="object-cover" />
        </div>
        <div className="min-w-0 [&>p]:mt-[18px] [&>p]:text-muted">
          <Label>About us</Label>
          <H2>Our Story</H2>
          <p className="mt-[26px]! font-serif text-2xl leading-[1.4] font-normal text-ink!">Locally owned and operated, small business.</p>
          <p>IslandGlow Tanning Studio is a boutique tanning operation run by two glowing ladies - Laura &amp; Coral!</p>
          <p>
            We are passionate about the benefits of UV Tanning. We come from Vancouver Island so we LOVE a Beach Day and the sunshine!
            After 13 years in Leduc, AB we have finally figured out how to deal with the long, cold Alberta Winters!
          </p>
          <p>We opened the Studio in 2021 and love providing a fun, CLEAN tanning environment for any sun seeker!</p>
          <p className="mt-9! font-serif text-[34px] leading-[1.2] font-light text-sage! italic sm:text-[40px]">— Laura &amp; Coral</p>
        </div>
      </Container>
    </Section>
  );
}
