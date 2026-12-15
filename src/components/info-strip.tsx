import { business } from "@/lib/content";
import { Container, Label } from "./ui";

// Divider lines for a 1 → 2 → 4 column grid of four cells.
export const quadBorders = [
  "",
  "border-t sm:border-t-0 sm:border-l sm:pl-7",
  "border-t lg:border-t-0 lg:border-l lg:pl-7",
  "border-t sm:border-l sm:pl-7 lg:border-t-0",
];

export function InfoStrip() {
  const items = [
    { label: "Visit", value: business.address },
    { label: "Hours", value: `${business.hours} · ${business.closed}` },
    { label: "Call", value: business.phone, href: business.phoneHref },
    { label: "Email", value: business.email, href: `mailto:${business.email}` },
  ];

  return (
    <section aria-label="Studio details" className="pt-[60px] sm:pt-[110px] lg:pt-[130px]">
      <Container className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div key={item.label} className={`min-w-0 border-line py-[22px] pr-7 sm:py-[30px] ${quadBorders[i]}`}>
            <Label className="mb-2.5">{item.label}</Label>
            <span className="block text-[14.5px] [overflow-wrap:anywhere]">
              {item.href ? (
                <a href={item.href} className="no-underline transition-colors hover:text-sage">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </span>
          </div>
        ))}
      </Container>
    </section>
  );
}
