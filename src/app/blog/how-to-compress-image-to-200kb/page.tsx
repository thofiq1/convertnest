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

const post = getBlogPost("how-to-compress-image-to-200kb")!;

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
  { q: "Is 200KB enough for a document photo?", a: "For a photo of one page, usually yes. In our test a detailed 4000 × 6000 page scan came out at 838 × 1258 pixels under 200KB, where normal-size text is readable but fine print is soft." },
  { q: "Does the tool change the pixel size?", a: "Only when it has to. If the image fits under 200KB at a sensible quality, the dimensions stay the same. Otherwise the tool reduces them step by step." },
  { q: "Which file types work?", a: "JPG, PNG and WebP. The result is always a JPG. HEIC photos from an iPhone need converting with HEIC to JPG first." },
  { q: "Can I get a PNG under 200KB?", a: "Not from this tool; it always saves a JPG, because JPG is what lets it aim at a size. If a form only takes PNG, resize the image smaller and save it as PNG with Image Converter." },
  { q: "Is my image uploaded to a server?", a: "No. The compression runs in your browser, so the image never leaves your device." },
];

export default function CompressImageTo200kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many online forms, email systems and website builders cap an image at 200KB. To get under it, open the free <Link href="/compress-image-to-200kb" style={linkStyle}>Compress Image to 200KB</Link> tool and drop in your picture. You get a JPG under 200KB at the highest quality that fits, with the final size shown before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 200 KB. Drop your image on the page or tap to choose it. The preview shows the final file size, the pixel dimensions and the JPG quality used. Press Download JPG. If the form also asks for a set width and height, type them in the optional Exact size boxes and apply the new settings.
          </P>
          <H2>What Fits in 200KB</H2>
          <P>
            We ran the tool on three test images (November 2026). A 6000 × 4000 camera photo of 6.8MB came out at 189.3 KB and 2458 × 1638 pixels. A tall 1154 × 4446 photo of 3.1MB came out at 191.3 KB and 923 × 3557 pixels. A detailed 4000 × 6000 scan of a full text page, 8.4MB, came out at 192.7 KB and 838 × 1258 pixels. 200KB is plenty for a photo shown on a screen, and enough for a one-page document photo with normal-size text.
          </P>
          <CtaBox toolSlug="compress-image-to-200kb" toolName="Compress Image to 200KB" />
          <H2>When 200KB Is the Wrong Tool</H2>
          <P>
            If you are uploading several pages, one PDF is easier than several photos: join them with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> and then use <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link> or a higher limit. If you only want a lighter image for a website and have no fixed limit, <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> lets you choose the quality yourself.
          </P>
          <H2>Get a Better Result</H2>
          <P>
            Crop away what you don't need with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> first, so the limit is spent on the subject. Start from the original file and not from a copy a chat app has already shrunk. Photograph documents flat, in even light, filling the frame.
          </P>
          <H2>File Types and Other Limits</H2>
          <P>
            The tool accepts JPG, PNG and WebP and always saves a JPG. Convert iPhone HEIC photos with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. There are matching tools for <Link href="/compress-image-to-100kb" style={linkStyle}>100KB</Link> and <Link href="/compress-image-to-500kb" style={linkStyle}>500KB</Link> if your limit is different.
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
