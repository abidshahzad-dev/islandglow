import type { ImageLoaderProps } from "next/image";

// Every photo in public/images is saved as <name>-<width>.webp in each of these
// widths, so phones download small files. next.config.ts lists the same widths.
const WIDTHS = [240, 480, 960, 1600];

// Photos are named without width or extension ("/images/pool"). Any other src,
// such as the imported hero photos, is returned unchanged.
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("/images/")) return src;
  return `${src}-${WIDTHS.find((w) => w >= width) ?? 1600}.webp`;
}
