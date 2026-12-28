import { business } from "@/lib/content";
import { BookForm } from "./book-form";
import { EmailText, Hours } from "./hours";
import { Panel } from "./panel";
import { Reveal } from "./reveal";
import { Container, H2, Label, Section, cn, frameClass } from "./ui";

const link = "border-b border-line no-underline transition-colors hover:border-sage hover:text-sage";
// Three narrow columns on small laptops need every pixel for the hours.
const panelPadding = "p-6 sm:p-8 lg:p-5 xl:p-7";

export function Contact() {
  return (
    <Section id="contact" className="border-t-0">
      <Container>
        <div className="mb-12 lg:mb-20">
          <Label>Come say hi</Label>
          <H2>Contact Us</H2>
        </div>

        <div className="grid gap-7 lg:grid-cols-3 lg:gap-6 [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-normal [&_p]:text-[15px] [&_p]:text-muted">
          <Panel inner={panelPadding}>
            <h3>{business.name}</h3>
            <p>{business.address}, Canada</p>
            <p className="mt-3.5 [overflow-wrap:anywhere]">
              <a href={business.phoneHref} className={link}>
                {business.phone}
              </a>
              <br />
              <a href={`mailto:${business.email}`} className={link}>
                <EmailText />
              </a>
            </p>
          </Panel>
          <Panel delay={120} inner={panelPadding}>
            <h3>Hours</h3>
            <div className="text-[15px] text-muted">
              <Hours />
            </div>
            <p className="mt-2">{business.closed}</p>
            <h3 className="mt-9">Cancellation Policy</h3>
            <p>We ask that you give us 24 hours notice if you need to cancel your appointment.</p>
          </Panel>
          <Panel delay={240} inner={panelPadding}>
            <h3>Book an Appointment</h3>
            <BookForm />
          </Panel>
        </div>

        <Reveal className="mt-7 lg:mt-8">
          <div className={cn("h-[320px] overflow-hidden bg-stone sm:h-[420px]", frameClass)}>
            <iframe
              loading="lazy"
              title="Map to Island Glow Tanning Studio"
              src={business.mapEmbed}
              className="size-full border-0 [filter:grayscale(.7)_contrast(.95)]"
            />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
