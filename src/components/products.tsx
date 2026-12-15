import Image from "next/image";
import { brands, img } from "@/lib/content";
import { Container, H2, Label, Section } from "./ui";

export function Products() {
  return (
    <Section id="products" className="bg-stone">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-[100px]">
          <div className="min-w-0">
            <Label>Find your favorites</Label>
            <H2>Treat your skin!</H2>
            <p className="mt-[22px] text-muted">
              It requires more than just UV light to build your perfect tan! Our Skincare Consultants are Smart Tan certified to ensure
              that they can provide you with a complete plan to develop and maintain your Island Glow! You could wash your hair with hand
              soap, but you probably wouldn&apos;t... Regular moisturizers are great, but they are NOT developed for the particular needs
              of your skin when UV tanning.
            </p>
            <p className="mt-[22px] text-muted">
              The indoor tanning products we offer in our studio are professional, salon quality, and specially formulated for specific
              skin types and the different steps of the tanning process. Come check out our selection in store!
            </p>
            <blockquote className="mt-10 border-l border-sage pl-6 font-serif text-[26px] leading-[1.3] font-light text-sage italic sm:text-[30px]">
              A Smart Tan means NEVER Sun Burned!
            </blockquote>
          </div>
          <div className="tone relative h-[340px] min-w-0 overflow-hidden sm:h-[420px] lg:h-[520px]">
            <Image src={img.bedWoman} alt="Woman relaxing in a tanning bed" fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 border-y border-stone-d lg:mt-[110px] lg:grid-cols-4">
          {brands.map((b, i) => (
            <div
              key={b.alt}
              className={`h-[120px] min-w-0 border-stone-d p-5 sm:h-[150px] sm:px-[34px] sm:py-7 ${
                // Divider lines for a 2 → 4 column grid.
                ["","border-l", "border-t lg:border-t-0 lg:border-l", "border-t border-l lg:border-t-0"][i]
              }`}
            >
              <div className="relative size-full">
                <Image src={b.image} alt={b.alt} fill sizes="(min-width: 1024px) 220px, 40vw" className="object-contain mix-blend-multiply" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
