import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Free Word to PDF Converter: Convert DOCX Online";
const description =
  "Convert Word to PDF free. Drop a .docx file, check the preview, then save it as a PDF from your browser. No upload, no signup. Complex layouts may shift.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["word to pdf", "word to pdf converter", "convert word to pdf", "docx to pdf", "convert word to pdf free"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/word-to-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/word-to-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
