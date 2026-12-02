import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Split PDF Online Free: Extract Pages from PDF";
const description =
  "Split a PDF or extract pages free. Click page thumbnails or type a range like 1-3, 5, or save every page as its own PDF. No upload, no signup.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["split pdf", "extract pages from pdf", "split pdf pages", "separate pdf pages", "pdf splitter"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/split-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/split-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
