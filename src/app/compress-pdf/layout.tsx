import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Compress PDF Online Free: Reduce PDF File Size";
const description =
  "Compress PDF files free in your browser. Pick one of four levels and compare the size before and after. No upload, no signup. Best for scanned PDFs.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["compress pdf", "compress pdf online free", "reduce pdf size", "pdf compressor", "shrink pdf", "make pdf smaller"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/compress-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/compress-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
