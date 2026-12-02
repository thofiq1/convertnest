import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "PDF to JPG Converter: Convert PDF to Image Free";
const description =
  "Convert PDF to JPG or PNG images free. Pick the pages, resolution and quality, then download each image or a ZIP. No upload, no signup, no watermark.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["pdf to jpg", "pdf to image", "pdf to image converter", "convert pdf to image", "pdf to png"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/pdf-to-jpg",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/pdf-to-jpg",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
