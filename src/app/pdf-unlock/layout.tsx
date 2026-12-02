import type { Metadata } from "next";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const title = "Unlock PDF Free: Remove PDF Password Online";
const description =
  "Remove the password from a PDF you can already open. Enter the password you know and download an unlocked copy. Free, no upload, no signup.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["unlock pdf", "remove pdf password", "pdf password remover", "decrypt pdf free", "pdf unlocker", "remove pdf protection"],
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title,
    description,
    url: "/pdf-unlock",
    siteName: "FitTheFile",
    type: "website",
  },
  alternates: {
    canonical: "/pdf-unlock",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
