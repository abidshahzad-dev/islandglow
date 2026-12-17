import Image from "next/image";
import { img } from "@/lib/content";
import { Container, H2, Label, Section } from "./ui";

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
        <div className="tone relative aspect-[4/5] w-full max-w-[480px] min-w-0 overflow-hidden bg-stone lg:sticky lg:top-28 lg:max-w-none">
          <Image src={img.beachHat} alt="Woman relaxing on a tropical beach" fill sizes="(min-width: 1024px) 42vw, 480px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <Label>About us</Label>
          <H2>Our Story</H2>
          <p className="mt-[26px] font-serif text-xl leading-[1.45] font-normal text-ink sm:text-2xl">{paragraphs[0]}</p>
          {paragraphs.slice(1).map((p) => (
            <p key={p} className="mt-[18px] text-muted">
              {p}
            </p>
          ))}
          <p className="mt-10 font-serif text-[28px] leading-[1.25] font-normal text-ink sm:text-[32px]">
            Your Glow, Your Confidence, Your Moment
          </p>
          <p className="mt-3 font-serif text-xl leading-[1.4] text-sage italic">
            Welcome to our story. Welcome to your glow, welcome to Island Glow!
          </p>
          <p className="mt-9 font-serif text-[34px] leading-[1.2] font-light text-sage italic sm:text-[40px]">— Janice &amp; Nadine</p>
        </div>
      </Container>
    </Section>
  );
}
