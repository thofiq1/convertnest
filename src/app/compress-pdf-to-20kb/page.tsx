import PdfSizeLandingPage, { pdfSizeMetadata } from "@/components/PdfSizeLandingPage";

export const metadata = pdfSizeMetadata(20);

export default function Page() {
  return <PdfSizeLandingPage kb={20} />;
}
