import Image from "next/image";
import { business, faqs, img, sprayBookingHref, sprayPrices, tips } from "@/lib/content";
import { EmailText } from "./hours";
import { Panel } from "./panel";
import { PriceList } from "./price-list";
import { Reveal } from "./reveal";
import { Card, CardRule, Container, H2, Label, Section, buttonClass, cn, frameClass } from "./ui";

export function Sunless() {
  return (
    <Section id="sunless">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[6fr_5fr] lg:gap-[100px]">
          <div className="relative min-w-0 sm:mb-10 lg:mb-0">
            <Reveal className="tone">
              <div className={cn("relative h-[420px] overflow-hidden bg-stone sm:h-[520px] lg:h-[640px]", frameClass)}>
                <Image
                  src={img.versaSpa}
                  alt="VersaSpa Pro in the studio"
                  fill
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Panel
              delay={200}
              inner="p-[18px]"
              className="mt-4 sm:absolute sm:right-4 sm:bottom-[-40px] sm:mt-0 sm:w-[44%] lg:right-[-40px] lg:bottom-[-50px]"
            >
              <div className="relative h-[220px] sm:h-[260px]">
                <Image
                  src={img.versaBooth}
                  alt="VersaSpa Pro booth"
                  fill
                  sizes="(min-width: 640px) 22vw, 80vw"
                  className="object-contain"
                />
              </div>
            </Panel>
          </div>

          <div className="min-w-0 lg:pt-10">
            <Label>Sunless spa &amp; skincare system</Label>
            <H2>VERSASpa® Pro</H2>
            <p className="mt-6 mb-9 text-muted">
              If you are looking for great colour, and you care about high-end skincare... THIS IS IT! The VersaSpa® Pro is the
              latest breakthrough in heated sunless spray tanning. Customizable with 4 levels of colour to find your perfect
              shade! The leader in skincare science and tanning technology.
            </p>
            <Panel className="mb-9" inner="px-6 py-2">
              <PriceList rows={sprayPrices} className="[&>div:first-child]:border-t-0" />
            </Panel>
            <a className={buttonClass} href={sprayBookingHref}>
              Book Now!
            </a>
          </div>
        </div>

        <div className="mt-[120px] mb-10 lg:mt-[180px] lg:mb-[70px]">
          <Label>Be prepared</Label>
          <H2>Spray Tan Tips</H2>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {tips.map((t, i) => (
            <Reveal key={t.title} delay={i * 120} className="tone group min-w-0">
              <Card>
                <figure className="relative aspect-[4/3] overflow-hidden bg-paper sm:aspect-square">
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="scale-[1.01] object-cover group-hover:scale-[1.07]"
                  />
                </figure>
                <CardRule />
                <div className="p-6">
                  <span className="mb-3 block font-serif text-[26px] leading-none font-light text-sage italic">{t.num}</span>
                  <h3 className="mb-2.5 text-2xl font-normal">{t.title}</h3>
                  <p className="text-[14.5px] text-muted">{t.text}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-[100px] grid items-start gap-10 lg:mt-[150px] lg:grid-cols-[5fr_7fr] lg:gap-[90px]">
          <Panel inner="p-6">
            <Image
              src={img.sprayGuide}
              alt="How to get a beautiful spray tan guide"
              width={900}
              height={722}
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="mx-auto h-auto max-h-[720px] w-full object-contain"
            />
          </Panel>

          <div className="faq min-w-0">
            <Label>Spray tan FAQs</Label>
            <h2 className="mb-9 text-[clamp(34px,4vw,48px)]">What to expect...</h2>
            <Reveal className="grid gap-4">
              {faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className={cn("bg-paper px-6 transition-colors duration-300 hover:border-gold open:border-gold", frameClass)}
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-serif text-[21px] leading-[1.25] font-normal focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-sage sm:text-2xl">
                    {f.q}
                  </summary>
                  <p className="pb-6 text-[15px] text-muted sm:pr-10">{f.a}</p>
                </details>
              ))}
            </Reveal>
            <p className="mt-7 text-sm text-muted [overflow-wrap:anywhere]">
              Please email{" "}
              <a href={`mailto:${business.email}`} className="underline decoration-line underline-offset-4 hover:text-sage">
                <EmailText />
              </a>{" "}
              if you cannot find an answer to your question.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
