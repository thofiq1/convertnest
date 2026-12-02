import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "HEIC to JPG Converter Free: iPhone Photo to JPG";
const description =
  "Convert iPhone HEIC photos to JPG or PNG free in your browser. Convert many at once and download a ZIP. No upload, no signup. Works in Chrome too.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["heic to jpg", "convert heic to jpeg", "iphone photo converter", "heic converter free", "heic to png"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/heic-to-jpg",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/heic-to-jpg",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
