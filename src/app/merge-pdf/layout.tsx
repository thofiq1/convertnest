import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Merge PDF Online Free: Combine PDF Files";
const description =
  "Merge PDF files into one, free. Drag the files into order and download a single PDF. No upload, no signup. Pages are copied without quality loss.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["merge pdf", "combine pdf files", "join pdf", "pdf merger online", "merge pdf free"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/merge-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/merge-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
