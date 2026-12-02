import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Image Converter: Convert to JPG, PNG or WebP";
const description =
  "Convert images to JPG, PNG or WebP free in your browser. Convert many at once and download a ZIP. No upload, no signup. Reads WebP, BMP and GIF too.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["image converter", "convert image format", "webp to jpg", "png to jpg", "jpg to png", "convert image online free"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/image-converter",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/image-converter",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
