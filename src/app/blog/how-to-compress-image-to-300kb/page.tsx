import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPost } from "@/lib/blog";
import {
  ArticleWrapper,
  Breadcrumb,
  ArticleHeader,
  ArticleBody,
  H2,
  P,
  CtaBox,
  RelatedPosts,
} from "@/components/BlogArticle";
import FaqSchema from "@/components/FaqSchema";
import { DEFAULT_OG_IMAGES } from "@/lib/site";

const post = getBlogPost("how-to-compress-image-to-300kb")!;

export const metadata: Metadata = {
  title: post.title,
  alternates: { canonical: `/blog/${post.slug}` },
  description: post.description,
  keywords: post.keywords,
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: post.title,
    description: post.description,
    siteName: "FitTheFile",
    type: "article",
    publishedTime: post.date,
  },
};

const linkStyle = { color: "var(--primary)" };

const faqs = [
  { q: "Will the text on my certificate stay readable at 300KB?", a: "In most cases, yes. 300KB is a generous limit for one page, so the tool can usually keep a good JPG quality. Look at the preview before you download. If small text looks soft, crop away the background first and compress again." },
  { q: "Does the tool change the pixel size of my photo?", a: "Only when it has to. If the image fits under 300KB at a sensible quality, the dimensions stay the same. Otherwise the tool makes the picture smaller step by step until it fits. The result card shows the final dimensions." },
  { q: "My image is already under 300KB. What happens?", a: "If it is a JPG that is already under the limit, you get the same file back without a second round of compression. A PNG or WebP is saved as a JPG under the limit." },
  { q: "Which file types can I use?", a: "JPG, PNG and WebP. The result is always a JPG. HEIC photos from an iPhone need converting with HEIC to JPG first. Clear areas of a PNG become white." },
  { q: "Is my document uploaded to a server?", a: "No. The compression runs in your browser, so the image never leaves your device." },
];

export default function CompressImageTo300kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many online forms ask for a photo of a document, such as a certificate, an ID card or a bill, and reject any file over 300KB. A picture taken with a phone camera is usually much larger than that. To fix it, open the free <Link href="/compress-image-to-300kb" style={linkStyle}>Compress Image to 300KB</Link> tool and drop in your picture. You get a JPG under 300KB at the highest quality that fits, and you see the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 300 KB. Drop your image on the page, or tap the box to choose a file. The tool works on one image at a time. The result card shows a preview, the new file size, the original size, the pixel dimensions and the JPG quality used. Press Download JPG to save it. The file name ends in -300kb, so it is easy to find later.
          </P>
          <H2>Keep the Text Readable</H2>
          <P>
            With a document photo, the goal is sharp text, not a pretty picture. The file size is shared across every pixel, so a wide border of desk or table around the page wastes space. Cut that border off with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> before you compress. The page then gets all of the 300KB. Take the photo in good light and hold the phone flat above the page, so the text is clear from the start.
          </P>
          <CtaBox toolSlug="compress-image-to-300kb" toolName="Compress Image to 300KB" />
          <H2>How the Tool Reaches 300KB</H2>
          <P>
            First it looks for the highest JPG quality that fits under the limit at the full pixel size. If that quality would be too low to look good, it makes the picture a little smaller and tries again. It repeats this until the result fits. If the image needed heavy compression, a note under the result suggests cropping first. The tool counts 1 KB as 1000 bytes, the stricter of the two common ways to count, so the file fits whichever way the website counts.
          </P>
          <H2>If the Form Wants a PDF or Exact Pixels</H2>
          <P>
            Some portals accept only PDF for certificates. In that case, turn the photo into a PDF with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>. If the PDF is over the limit, our guide on <Link href="/blog/how-to-compress-pdf-to-300kb" style={linkStyle}>compressing a PDF to 300KB</Link> shows the next step. If the form asks for a set width and height as well, type both numbers in the optional Exact size boxes and press Apply new settings. The picture is scaled to fill that shape and the edges that do not fit are cut off evenly, so keep the page in the middle.
          </P>
          <H2>File Types and Other Limits</H2>
          <P>
            The tool accepts JPG, PNG and WebP and always saves a JPG. Clear areas of a PNG become white. Convert iPhone HEIC photos with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If your limit is different, you can type another number in the target box, or read our guides on <Link href="/blog/how-to-compress-image-to-200kb" style={linkStyle}>compressing an image to 200KB</Link> and <Link href="/blog/how-to-compress-image-to-500kb" style={linkStyle}>to 500KB</Link>. Nothing is uploaded: the work happens in your browser. The site is free and shows ads.
          </P>
        </ArticleBody>
      </article>

      <FaqSchema faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      <section style={{ marginTop: "2.5rem" }}>
        <h2 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "1rem" }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {faqs.map((faq, i) => (
            <details key={i} style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "0.75rem", overflow: "hidden" }}>
              <summary style={{ padding: "1rem 1.25rem", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", listStyle: "none" }}>
                {faq.q}
              </summary>
              <div style={{ padding: "0 1.25rem 1rem", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      <RelatedPosts currentSlug={post.slug} />
    </ArticleWrapper>
  );
}
