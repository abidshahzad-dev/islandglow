import Image from "next/image";
import { img } from "@/lib/content";
import { Reveal } from "./reveal";
import { Container, H2, Label, Section, cn, frameClass } from "./ui";

// Story written by the new owners, Janice & Nadine.
const paragraphs = [
  "My journey has always been rooted in helping people look and feel their very best. For many years, I had the privilege of owning and operating a fitness studio and personal training business, where I developed a true passion for wellness, confidence, and the power of investing in yourself.",
  "That passion has now inspired an exciting new chapter!",
  "I am thrilled to introduce my newest venture - a tanning studio created with the belief that feeling beautiful starts with feeling confident in your own skin.",
  "Having personally experienced the difference a beautiful, healthy-looking glow can make in how I look and feel, I truly believe in the experience and the confidence it can bring.",
  "To me, beauty and wellness go hand in hand. It's not just about how you look; it's about how you carry yourself, how you feel, and the confidence that shines from within.",
  "My vision is to create more than just a tanning studio. I want it to be a welcoming space where you can take a moment for yourself, feel pampered, embrace self-care, and leave feeling refreshed, radiant, and confident.",
  "This venture represents my continued passion for helping people feel their best, inside and out. I am so excited to share this journey with you and welcome you into a space where confidence meets beauty and a little extra glow makes every day brighter.",
  "Because you deserve to feel beautiful, confident, and radiant - every single day.",
];

export function Story() {
  return (
    <Section id="story">
      <Container className="grid items-start gap-10 lg:grid-cols-[5fr_6fr] lg:gap-[110px]">
        {/* On desktop the photo stays in view while the longer story scrolls past. */}
        <Reveal className="tone w-full max-w-[480px] min-w-0 lg:sticky lg:top-28 lg:max-w-none">
          <div className={cn("relative aspect-[4/5] overflow-hidden bg-stone", frameClass)}>
            {/* A wide photo in a tall frame: it is drawn nearly 3x wider than the frame (hence sizes) and lined up on the woman at its right. */}
            <Image
              src={img.beachHat}
              alt="Woman relaxing on a tropical beach"
              fill
              sizes="(min-width: 1024px) 115vw, 1330px"
              className="object-cover object-right"
            />
          </div>
        </Reveal>
        <div className="min-w-0">
          <Label>About us</Label>
          <H2>Our Story</H2>
          {/* All story text uses the page's normal paragraph font, size and colour. */}
          {paragraphs.map((p) => (
            <p key={p} className="mt-[22px] text-muted">
              {p}
            </p>
          ))}
          <p className="mt-[22px] font-medium text-muted">Your Glow, Your Confidence, Your Moment</p>
          <p className="mt-[22px] text-muted">Welcome to our story. Welcome to your glow, welcome to Island Glow!</p>
          <p className="mt-[22px] font-medium text-muted">— Janice</p>
        </div>
      </Container>
    </Section>
  );
}
