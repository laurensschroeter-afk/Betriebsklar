"use client";
import { IMAGE_WIDTHS } from "./image-widths";

type LoaderArgs = { src: string; width: number; quality?: number };

/** /images/hero.jpg + 1280 → /images/_generated/hero-1280.webp */
export default function imageLoader({ src, width }: LoaderArgs): string {
  const match = src.match(/^\/images\/([^/]+)\.(jpe?g|png|webp)$/i);
  if (!match) return src;
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/images/_generated/${match[1]}-${w}.webp`;
}
