import { business } from "@/lib/content";
import { BookForm } from "./book-form";
import { EmailText, Hours } from "./hours";
import { Container, H2, Label, Section } from "./ui";

const link = "border-b border-line no-underline transition-colors hover:border-sage hover:text-sage";

export function Contact() {
  return (
    <Section id="contact" className="border-t-0">
      <Container>
        <div className="mb-12 lg:mb-20">
          <Label>Come say hi</Label>
          <H2>Contact Us</H2>
        </div>

        <div className="grid divide-y divide-line border-t border-ink lg:grid-cols-3 lg:divide-x lg:divide-y-0 [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-normal [&_p]:text-[15px] [&_p]:text-muted">
          <div className="min-w-0 py-10 lg:pt-11 lg:pr-10 lg:pb-0">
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
          </div>
          <div className="min-w-0 py-10 lg:px-10 lg:pt-11 lg:pb-0">
            <h3>Hours</h3>
            <div className="text-[15px] text-muted">
              <Hours />
            </div>
            <p className="mt-2">{business.closed}</p>
            <h3 className="mt-9">Cancellation Policy</h3>
            <p>We ask that you give us 24 hours notice if you need to cancel your appointment.</p>
          </div>
          <div className="min-w-0 py-10 lg:pt-11 lg:pb-0 lg:pl-10">
            <h3>Book an Appointment</h3>
            <BookForm />
          </div>
        </div>

        <div className="mt-[60px] h-[320px] border border-line bg-stone sm:h-[420px] lg:mt-[90px]">
          <iframe
            loading="lazy"
            title="Map to Island Glow Tanning Studio"
            src={business.mapEmbed}
            className="size-full border-0 [filter:grayscale(.7)_contrast(.95)]"
          />
        </div>
      </Container>
    </Section>
  );
}
