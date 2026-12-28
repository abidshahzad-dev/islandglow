import { business } from "@/lib/content";
import { EmailText, Hours } from "./hours";
import { Panel } from "./panel";
import { Container, Label } from "./ui";

export function InfoStrip() {
  const items = [
    { label: "Visit", value: business.address },
    { label: "Hours", value: <Hours /> },
    { label: "Call", value: business.phone, href: business.phoneHref },
    { label: "Email", value: <EmailText />, href: `mailto:${business.email}` },
  ];

  return (
    <section aria-label="Studio details" className="pt-[60px] sm:pt-20 lg:pt-[100px]">
      <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_0.8fr_1.15fr]">
        {items.map((item, i) => (
          <Panel key={item.label} delay={i * 100} inner="p-5 sm:py-7">
            <Label className="mb-2.5">{item.label}</Label>
            <div className="text-[14.5px] [overflow-wrap:anywhere]">
              {item.href ? (
                <a href={item.href} className="no-underline transition-colors hover:text-sage">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </div>
          </Panel>
        ))}
      </Container>
    </section>
  );
}
