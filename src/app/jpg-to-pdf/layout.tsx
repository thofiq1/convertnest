import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "JPG to PDF Converter: Combine Images into a PDF";
const description =
  "Convert JPG, PNG or WebP images to one PDF, free. One image per page, in the order you set. No upload, no signup. Small images are not enlarged.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["jpg to pdf", "image to pdf", "convert jpg to pdf free", "photo to pdf", "jpeg to pdf converter"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/jpg-to-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/jpg-to-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
