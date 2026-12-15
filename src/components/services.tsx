import Image from "next/image";
import { services } from "@/lib/content";
import { Container, H2, Label, Lede, Section } from "./ui";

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

        <div className="grid md:grid-cols-2 md:gap-x-10 lg:gap-x-20">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`tone grid min-w-0 grid-cols-[40px_1fr] gap-x-3.5 border-t border-line py-9 sm:grid-cols-[56px_1fr] sm:gap-x-[26px] lg:py-[46px] ${i % 2 ? "lg:translate-y-[90px]" : ""}`}
            >
              <span className="font-serif text-[28px] leading-none font-light text-sage italic">0{i + 1}</span>
              <div className="min-w-0">
                <figure className="relative mb-7 aspect-[4/3] overflow-hidden bg-stone">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
                </figure>
                <h3 className="mb-3 text-[26px] font-normal">{s.title}</h3>
                <p className="text-[15px] text-muted">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
