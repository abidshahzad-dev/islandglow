import Image from "next/image";
import { services } from "@/lib/content";
import { Reveal } from "./reveal";
import { Container, H2, Label, Lede, Section, cn } from "./ui";

export function Services() {
  return (
    <Section className="border-t-0">
      <Container className="lg:pb-[90px]">
        <div className="mb-10 grid items-end gap-10 lg:mb-[90px] lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Label>What we do</Label>
            <H2>Services</H2>
          </div>
          <Lede className="lg:mt-0">Locally owned and operated, small business.</Lede>
        </div>

        <div className="grid gap-7 md:grid-cols-2 md:gap-8 lg:gap-x-12 lg:gap-y-12">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i % 2 ? 150 : 0} className={cn("tone group min-w-0", i % 2 === 1 && "lg:translate-y-[90px]")}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-gold/60 bg-paper shadow-[0_10px_30px_rgb(90_60_30/0.12)] transition-[translate,border-color,box-shadow] duration-500 ease-out group-hover:-translate-y-2 group-hover:border-gold group-hover:shadow-[0_24px_50px_rgb(90_60_30/0.24)]">
                <figure className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className={cn("object-cover", s.zoom ?? "scale-[1.01] group-hover:scale-[1.07]")}
                  />
                </figure>
                {/* Gold line that draws across under the photo on hover. */}
                <span aria-hidden className="h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-700 ease-out group-hover:scale-x-100" />
                <div className="flex gap-4 p-6 sm:gap-5 sm:p-8">
                  <span className="pt-0.5 font-serif text-[28px] leading-none font-light text-sage italic">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="mb-3 text-[26px] font-normal">{s.title}</h3>
                    <p className="text-[15px] text-muted">{s.text}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
