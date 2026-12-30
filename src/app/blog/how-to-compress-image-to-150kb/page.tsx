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

const post = getBlogPost("how-to-compress-image-to-150kb")!;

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
  { q: "Will my ID card still be readable at 150KB?", a: "Usually yes, if the card fills most of the picture. Look at the preview before you download. If the small print looks soft, crop away the background around the card and compress again." },
  { q: "Does the tool make my photo smaller in pixels?", a: "Only when it has to. If the image fits under 150KB at a sensible JPG quality, the pixel size stays the same. If not, the tool shrinks the picture in steps until it fits. The result card shows the final dimensions." },
  { q: "My photo is already under 150KB. What happens?", a: "A JPG that is already under the limit comes back as the same file, with no second round of compression. A PNG or WebP is saved as a JPG under the limit." },
  { q: "Which file types can I use?", a: "JPG, PNG and WebP. The result is always a JPG. HEIC photos from an iPhone need converting with HEIC to JPG first. Clear areas of a PNG become white." },
  { q: "Is my ID photo uploaded to a server?", a: "No. The compression runs in your browser, so the picture never leaves your device." },
];

export default function CompressImageTo150kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Some application forms and account pages reject any picture over 150KB. This limit is common for a photo of an ID card or a profile picture. A photo from a phone camera is usually far larger. To fix it, open the free <Link href="/compress-image-to-150kb" style={linkStyle}>Compress Image to 150KB</Link> tool and drop in your picture. You get a JPG under 150KB at the highest quality that fits, and you see the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 150 KB. Drop your image on the page, or tap the box to choose a file. The tool works on one image at a time. The result card shows a preview, the new file size, the original size, the pixel dimensions and the JPG quality used. Press Download JPG to save it. The file name ends in -150kb, so you can tell it apart from the original.
          </P>
          <H2>Photos of an ID Card</H2>
          <P>
            On an ID card, the name, the number and the dates must stay easy to read. The 150KB is shared across the whole picture, so every bit of table or hand around the card takes space away from the card itself. Cut the background off with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> first, then compress. Lay the card flat, use good light, and avoid glare from a lamp or the flash. If you need the front and the back, compress each photo on its own.
          </P>
          <CtaBox toolSlug="compress-image-to-150kb" toolName="Compress Image to 150KB" />
          <H2>Profile Pictures and Exact Pixel Sizes</H2>
          <P>
            A profile picture often needs a set shape as well as a size limit. If the form gives a width and height in pixels, type both numbers in the optional Exact size boxes and press Apply new settings. The picture is scaled to fill that shape, and the edges that do not fit are cut off evenly on both sides. Keep your face in the middle of the photo so it is not cut. For a square picture, you can also follow our guide on <Link href="/blog/how-to-crop-image-to-square" style={linkStyle}>cropping an image to a square</Link> first.
          </P>
          <H2>How the Tool Reaches 150KB</H2>
          <P>
            First it looks for the highest JPG quality that fits under the limit at the full pixel size. If that quality would be too low to look good, it makes the picture a little smaller and tries again. It repeats this until the result fits. If the image needed heavy compression, a note under the result suggests cropping first. The tool counts 1 KB as 1000 bytes. That is the stricter of the two common ways to count, so the file fits whichever way the website counts.
          </P>
          <H2>File Types and Other Limits</H2>
          <P>
            The tool accepts JPG, PNG and WebP and always saves a JPG. Clear areas of a PNG become white. Convert iPhone HEIC photos with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If the form wants a PDF, not a picture, turn the photo into one with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>, then see our guide on <Link href="/blog/how-to-compress-pdf-to-150kb" style={linkStyle}>compressing a PDF to 150KB</Link>. If your limit is different, type another number in the target box, or read our guides on <Link href="/blog/how-to-compress-image-to-100kb" style={linkStyle}>compressing an image to 100KB</Link> and <Link href="/blog/how-to-compress-image-to-200kb" style={linkStyle}>to 200KB</Link>. Nothing is uploaded: the work happens in your browser. The site is free and shows ads.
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
