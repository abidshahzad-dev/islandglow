import { priceColumns } from "@/lib/content";
import { PriceList } from "./price-list";
import { Container, H2, Label, Lede, Section } from "./ui";

export function Prices() {
  return (
    <Section id="prices">
      <Container>
        <div className="mx-auto mb-14 max-w-[720px] text-center lg:mb-[90px]">
          <Label>Bundle and save</Label>
          <H2>Price Menu</H2>
          <Lede className="mx-auto max-w-[640px]">
            You can use your sessions whenever you like OR share with a friend, they NEVER expire! If you tan only for special
            events, trips, or you are tanning less than once per week - sessions may work best for you.
          </Lede>
        </div>

        <div className="grid divide-y divide-line border-t border-ink lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {priceColumns.map((col) => (
            <div key={col.title} className="min-w-0 py-10 lg:px-10 lg:pt-11 lg:pb-2.5 lg:first:pl-0 lg:last:pr-0">
              <Label>{col.num}</Label>
              <h3 className="text-[26px] font-normal">{col.title}</h3>
              <p className="mt-3 mb-6 text-sm text-muted">{col.note}</p>
              <PriceList rows={col.rows} />
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 bg-sage-wash px-6 py-10 sm:px-10 sm:py-[50px] lg:mt-[110px] lg:grid-cols-[4fr_8fr] lg:gap-20 lg:p-[70px]">
          <div>
            <Label>Membership</Label>
            <div className="font-serif text-[clamp(72px,9vw,120px)] leading-none font-light text-sage">
              $75
              <small className="mt-3.5 block font-sans text-[11px] leading-[1.4] font-medium tracking-[0.24em] text-ink uppercase">
                /Month
              </small>
            </div>
          </div>
          <div className="min-w-0">
            <h3 className="mb-[18px] text-[30px] font-normal sm:text-4xl">Easy, Unlimited, Best Value</h3>
            <p className="max-w-[620px] text-[15.5px]">
              Our Membership is designed to give our clients the best tan at the best possible price! Our no-fee enrollment secures
              you great perks like unlimited UV AND SPRAY TAN! You also get 25% off all products and your monthly fee is auto-paid on
              the 1st of each month, so you never have to worry about when your package expires!
            </p>
            <p className="mt-3.5 max-w-[620px] text-[15.5px]">
              Our simple hassle-free cancellation after 90 days, means you can opt out of your membership without penalty. Choose UV
              or Sunless or BOTH, any time!
            </p>
          </div>
        </div>

        <p className="mt-14 text-center font-serif text-2xl leading-[1.4] font-normal text-sage italic">
          *Drop-ins WELCOME! Single use rates starting at $14!
        </p>
      </Container>
    </Section>
  );
}
