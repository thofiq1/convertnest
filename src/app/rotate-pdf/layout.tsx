import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Rotate PDF Online Free: Turn Pages and Save";
const description =
  "Rotate PDF pages free and save them the right way up. Turn one page or all pages in 90 degree steps. No upload, no signup. Text stays selectable.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["rotate pdf", "rotate pdf pages", "turn pdf", "fix pdf orientation", "rotate pdf online free"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/rotate-pdf",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/rotate-pdf",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
