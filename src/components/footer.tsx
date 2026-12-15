import Image from "next/image";
import { business, img } from "@/lib/content";
import { Container, TextLink } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-12 text-[13px] text-muted">
      <Container className="flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Image src={img.logo} alt={business.name} width={400} height={109} className="h-[34px] w-auto" />
        <span>Copyright © 2025 Island Glow Tanning Studio - All Rights Reserved.</span>
        <TextLink href={business.directions} target="_blank" rel="noopener noreferrer">
          Get Directions
        </TextLink>
      </Container>
    </footer>
  );
}
