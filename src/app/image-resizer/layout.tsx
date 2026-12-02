import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Image Resizer: Resize Images Online Free";
const description =
  "Resize images free in your browser: exact pixels, a percentage, or social media sizes. Resize many at once and download a ZIP. No upload, no signup.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["resize image", "image resizer", "resize photo online", "change image size", "resize image for social media"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/image-resizer",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/image-resizer",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
