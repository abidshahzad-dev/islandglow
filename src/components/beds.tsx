import Image from "next/image";
import { beds } from "@/lib/content";
import { Panel } from "./panel";
import { Container, H2, Label, Lede, Section } from "./ui";

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="tone relative block size-[76px] flex-none overflow-hidden rounded-lg bg-stone">
      <Image src={src} alt={alt} fill sizes="76px" className="object-cover" />
    </span>
  );
}

export function Beds() {
  return (
    <Section id="uv" className="bg-stone">
      <Container>
        <div className="mb-10 grid items-end gap-10 lg:mb-[70px] lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Label>Find your level</Label>
            <H2>Tanning Options</H2>
          </div>
          <Lede className="lg:mt-0">
            We have lay down AND stand up UV options so you can tan comfortably and achieve full, well-developed, EVEN colour!
          </Lede>
        </div>

        {/* Tablet and desktop: comparison table */}
        <Panel lift={false} className="hidden md:block" inner="overflow-hidden">
          <table className="w-full border-collapse [&_td:first-child]:pl-8 [&_td:last-child]:pr-8 [&_th:first-child]:pl-8 [&_th:last-child]:pr-8">
            <thead>
              <tr className="border-b-2 border-gold/60 text-left text-[11px] leading-[1.4] font-medium tracking-[0.22em] text-sage uppercase">
                <th scope="col" className="py-5 pr-[18px] font-medium">
                  Level
                </th>
                <th scope="col" className="py-5 pr-[18px] font-medium">
                  Bed
                </th>
                <th scope="col" className="py-5 pr-[18px] font-medium">
                  Max time
                </th>
                <th scope="col" className="py-5 font-medium">
                  Bulbs
                </th>
              </tr>
            </thead>
            <tbody>
              {beds.map((b) => (
                <tr
                  key={b.level}
                  className="border-b border-line text-[15px] transition-colors duration-300 last:border-0 hover:bg-gold/10 [&:hover_img]:filter-none"
                >
                  <td className="w-[142px] py-[22px] pr-[18px] font-serif text-2xl leading-none font-light whitespace-nowrap text-sage italic">
                    {b.level}
                  </td>
                  <td className="py-[22px] pr-[18px]">
                    <div className="flex items-center gap-[22px]">
                      <Thumb src={b.image} alt={b.name} />
                      <div className="min-w-0">
                        <b className="block font-serif text-[22px] leading-[1.2] font-normal">{b.name}</b>
                        <small className="mt-0.5 block text-[13.5px] text-muted">{b.tag}</small>
                      </div>
                    </div>
                  </td>
                  <td className="py-[22px] pr-[18px] whitespace-nowrap">{b.time}</td>
                  <td className="py-[22px]">{b.bulbs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        {/* Phones: one card per bed */}
        <ul className="grid gap-4 md:hidden">
          {beds.map((b) => (
            <li key={b.level}>
              <Panel inner="flex gap-4 p-5">
                <Thumb src={b.image} alt={b.name} />
                <div className="min-w-0">
                  <span className="font-serif text-lg leading-none font-light text-sage italic">{b.level}</span>
                  <b className="block font-serif text-[22px] leading-[1.2] font-normal">{b.name}</b>
                  <small className="block text-[13.5px] text-muted">{b.tag}</small>
                  <p className="mt-1.5 text-sm">
                    {b.time} · {b.bulbs}
                  </p>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
