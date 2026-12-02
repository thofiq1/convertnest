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

const post = getBlogPost("how-to-convert-pdf-to-jpg-image")!;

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
  { q: "How do I turn a PDF into an image for free?", a: "Open PDF to JPG, drop in the PDF and press Convert. Every page becomes a JPG or PNG picture that you can download. There is no signup and no watermark." },
  { q: "Should I pick JPG or PNG?", a: "Pick JPG when you want a small file, for example for an upload form or a chat message. Pick PNG when you want every pixel kept exactly, and a bigger file is fine. In our test the PNG was about 1.8 times the size of the JPG." },
  { q: "How big are the images in pixels?", a: "It depends on the page size and the Resolution button. In our test an A4 page came out at 595 x 841 pixels at 1x, 1190 x 1683 at 2x and 1785 x 2525 at 3x." },
  { q: "Can I convert only one page?", a: "Yes. Choose Custom Range and type the page numbers you want, like 2 or 1-3, 5. Only those pages are converted." },
  { q: "Is my PDF uploaded to a server?", a: "No. The pages are drawn and saved inside your browser, so the file stays on your device." },
];

export default function PdfToJpgImagePost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Sometimes a form, a chat app or a slide needs a picture, but your document is a PDF. The free <Link href="/pdf-to-jpg" style={linkStyle}>PDF to JPG</Link> tool turns each page of a PDF into a JPG or PNG image. It runs in your browser, so the file is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop one PDF on the page or click to choose it. The tool shows the file name and the page count. Choose the output format, JPEG or PNG. Choose a resolution: 1x, 2x or 3x. For JPEG you can also move the Quality slider, which starts at 92%. Then press the Convert button. Each page appears as a small preview with its file size. Download one page with the arrow under it. If you converted more than one page, the Download All button gives you every image in one ZIP file.
          </P>
          <H2>Convert Only the Pages You Need</H2>
          <P>
            By default the tool converts all pages. To convert some of them, press Custom Range and type the page numbers, for example 1-3, 5. This is faster for a long document and saves memory. If you ask for more than 300 pages at once, the tool asks you to confirm first.
          </P>
          <H2>What Size Will the Images Be?</H2>
          <P>
            We ran the tool on a one-page A4 scan of a text page, a 368KB PDF (tested December 2026). At 1x the JPG was 595 x 841 pixels and 245.5 KB. At 2x it was 1190 x 1683 pixels and 927 KB. At 3x it was 1785 x 2525 pixels and 1.74 MB. All three used the default 92% quality. The same page as a PNG at 2x was 1.60 MB. Your numbers will differ, because they depend on the page size and on what is on the page.
          </P>
          <CtaBox toolSlug="pdf-to-jpg" toolName="PDF to JPG" />
          <H2>Which Settings to Choose</H2>
          <P>
            2x is the default and is a good choice for reading on a screen. Use 3x when you need to zoom in on small text or want to print the image. Use 1x when a small file matters more than sharpness. JPG gives smaller files. PNG keeps every pixel exactly as drawn, so the file is larger. Lowering the JPG quality slider also makes the file smaller, but text edges get less clean.
          </P>
          <H2>If the Image Is Too Big for a Form</H2>
          <P>
            Many upload forms want a JPG under a set size. Convert the page here first, then use <Link href="/compress-image-to-200kb" style={linkStyle}>Compress Image to 200KB</Link> or <Link href="/compress-image-to-100kb" style={linkStyle}>Compress Image to 100KB</Link> to bring it under the limit. If you only need part of the page, such as a photo or a signature, cut it out with <Link href="/image-crop" style={linkStyle}>Image Crop</Link>.
          </P>
          <H2>Limits to Know</H2>
          <P>
            The tool takes one PDF at a time, up to 100MB. A PDF that needs a password to open must be unlocked first. You can do that with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link> if you know the password. The images are pictures of the pages, so you cannot select or copy text from them. To go the other way and put pictures into a PDF, use <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>. If you only want a few pages as a smaller PDF and not as images, read our guide on <Link href="/blog/how-to-split-pdf-extract-pages" style={linkStyle}>how to split a PDF and extract pages</Link>.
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
