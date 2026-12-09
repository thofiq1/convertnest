import PdfSizeLandingPage, { pdfSizeMetadata } from "@/components/PdfSizeLandingPage";

export const metadata = pdfSizeMetadata(150);

export default function Page() {
  return <PdfSizeLandingPage kb={150} />;
}
