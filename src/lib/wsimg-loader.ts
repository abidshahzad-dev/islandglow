"use client";

import type { ImageLoaderProps } from "next/image";

// The site's photos are hosted on GoDaddy's image CDN (img1.wsimg.com), which
// resizes on the fly with a "/:/rs=w:<width>" suffix. Using it as the next/image
// loader gives every image a responsive srcset without spending Vercel's
// image-optimization quota. Any other src is returned unchanged.
export default function wsimgLoader({ src, width }: ImageLoaderProps): string {
  if (src.startsWith("https://img1.wsimg.com/")) {
    return `${src}/:/rs=w:${width},cg:true`;
  }
  return src;
}
