import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Image Compressor: Compress JPG, PNG, WebP Free";
const description =
  "Compress JPG, PNG and WebP images free in your browser. Set quality and width, compare sizes, download one file or a ZIP. No upload, no signup.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["compress image", "image compressor", "reduce image size", "compress jpg", "compress png online free"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/image-compressor",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/image-compressor",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
