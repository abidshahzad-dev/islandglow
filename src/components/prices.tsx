import { blushPrices, dropInFrom, monthlyPrices, packSizes, sprayPrices, uvTiers } from "@/lib/content";
import { PriceList } from "./price-list";
import { Container, H2, Label, Lede, Section, TextLink } from "./ui";

const priceText = "font-serif text-[21px] leading-[1.2] font-normal whitespace-nowrap sm:text-2xl";

/** 1. UV tanning: four levels × four pack sizes. A table on tablet/desktop, cards on phones. */
function UvMatrix() {
  return (
    <>
      <table className="hidden w-full border-collapse md:table">
        <thead>
          <tr className="border-b border-line text-[11px] leading-[1.4] font-medium tracking-[0.22em] text-sage uppercase">
            <th scope="col" className="py-4 pr-6 text-left font-medium">Level</th>
            {packSizes.map((p) => (
              <th key={p} scope="col" className="py-4 pl-4 text-right font-medium">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {uvTiers.map((t) => (
            <tr key={t.name} className="border-b border-line">
              <th scope="row" className="py-5 pr-6 text-left font-normal">
                <span className="block font-serif text-2xl leading-tight font-normal">{t.name}</span>
                <small className="mt-0.5 block text-[13px] text-muted">{t.detail}</small>
              </th>
              {t.prices.map((price, i) => (
                <td key={packSizes[i]} className={`py-5 pl-4 text-right ${priceText}`}>
                  {price}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="md:hidden">
        {uvTiers.map((t) => (
          <li key={t.name} className="border-b border-line py-6">
            <span className="block font-serif text-2xl leading-tight font-normal">{t.name}</span>
            <small className="mt-0.5 block text-[13px] text-muted">{t.detail}</small>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {t.prices.map((price, i) => (
                <div key={packSizes[i]} className="flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
                  <dt className="text-[13px] text-muted">{packSizes[i]}</dt>
                  <dd className="font-serif text-xl leading-none font-normal whitespace-nowrap">{price}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

function Column({ num, title, note, children }: { num: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 py-10 lg:px-10 lg:pt-11 lg:pb-2.5 lg:first:pl-0 lg:last:pr-0">
      <Label>{num}</Label>
      <h3 className="text-[26px] font-normal">{title}</h3>
      <p className="mt-3 mb-6 text-sm text-muted">{note}</p>
      {children}
    </div>
  );
}

export function Prices() {
  return (
    <Section id="prices">
      <Container>
        <div className="mx-auto mb-14 max-w-[720px] text-center lg:mb-[90px]">
          <Label>Island Glow Premium</Label>
          <H2>Price Menu</H2>
          <Lede className="mx-auto max-w-[640px]">
            You can use your sessions whenever you like OR share with a friend, they NEVER expire! If you tan only for special
            events, trips, or you are tanning less than once per week - sessions may work best for you.
          </Lede>
        </div>

        <div className="border-t border-ink pt-10 lg:pt-11">
          <Label>I.</Label>
          <h3 className="text-[26px] font-normal">UV Tanning</h3>
          <p className="mt-3 mb-4 text-sm text-muted">Single sessions and session packs for every level.</p>
          <UvMatrix />
        </div>

        <div className="mt-14 grid divide-y divide-line border-t border-ink lg:mt-20 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <Column
            num="II."
            title="30 Days of Glow"
            note="UV tanning packages, Levels I to IV. Expires 30 days from first use. If you think you can tan more than 5 times in a month - this is your best value!"
          >
            <PriceList rows={monthlyPrices} />
            <p className="mt-2 text-sm text-muted">Ask our team about session limits.</p>
          </Column>
          <Column
            num="III."
            title="Blush Bed Red Light Therapy"
            note="Lay down · 20 min max. UV Light with Red Light benefits, working in harmony to stimulate oxygen production, increase blood flow, boost your melanin and vitamin D - all while providing you with a gentler tanning experience!"
          >
            <PriceList rows={blushPrices} />
          </Column>
          <Column num="IV." title="Spray Tanning / VersaSpa®" note="Heated, sunless spray tanning in our private VersaSpa® Pro booth.">
            <PriceList rows={sprayPrices} />
            <TextLink href="#sunless" className="mt-6">
              About VersaSpa® Pro
            </TextLink>
          </Column>
        </div>

        <p className="mt-14 text-center font-serif text-2xl leading-[1.4] font-normal text-sage italic">
          *Drop-ins WELCOME! Single use rates starting at {dropInFrom}!
        </p>
        <p className="mt-4 text-center text-sm text-muted">UV tanning is for ages 18+ only. ID may be required.</p>
      </Container>
    </Section>
  );
}
