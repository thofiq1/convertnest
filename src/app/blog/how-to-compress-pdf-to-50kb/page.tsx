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

const post = getBlogPost("how-to-compress-pdf-to-50kb")!;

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
  { q: "Can any PDF be compressed to 50KB?", a: "No. In our tests one scanned page of small text fitted, but the text was soft. Two to five pages also came out under 50KB, but the text was too blurred to read. A 17-page scan could not go below 124.3 KB." },
  { q: "Why is the text blurry after compressing to 50KB?", a: "To fit the limit, each page is saved as a low-resolution image. One A4 page had to drop to 50 or 60 DPI in our tests, which makes small print soft." },
  { q: "My PDF is already under 50KB. What happens?", a: "The tool tells you it is already under the limit and gives the file back unchanged." },
  { q: "Can I select text in the compressed PDF?", a: "No. Each page is rebuilt as an image, so the text cannot be selected or searched. Keep your original file." },
  { q: "Is my PDF uploaded to a server?", a: "No. The compression runs in your browser, so the document stays on your device." },
];

export default function CompressPdfTo50kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Some exam and application forms only accept a PDF under 50KB. That is a very small limit. The free <Link href="/compress-pdf-to-50kb" style={linkStyle}>Compress PDF to 50KB</Link> tool gets as close as it can and shows you the result before you download. This guide explains how to use it and what 50KB can and cannot hold.
          </P>
          <H2>Step by Step</H2>
          <P>
            The Target size box is already set to 50 KB. Drop your PDF on the page or tap to choose it. The tool starts at once. When it finishes, it shows the new size, the page count, and the resolution and quality it used. Press Download PDF. The tool counts 1KB as 1000 bytes, the stricter of the two common ways, so the file fits whether a form counts 1KB as 1000 or 1024 bytes.
          </P>
          <H2>What Really Fits in 50KB</H2>
          <P>
            We ran the tool on scanned test pages full of small text (tested December 2026). A one-page A4 scan of 368KB came out at 48.8 KB, at 50 DPI. A second one-page scan of 890KB came out at 47.8 KB, at 60 DPI. On both, the small text was soft. It could be read on the 60 DPI page, with effort, and was hard to read on the 50 DPI page.
          </P>
          <P>
            A 2-page scan, a 3-page scan and a 5-page scan also came out under 50KB, at 40 to 50 DPI. But when we opened them, the text was too blurred to read. A 17-page scan could not fit at all. The smallest size the tool reached was 124.3 KB. So in practice, 50KB is a one-page limit. A simple page with large print, such as a certificate, will look better than a dense page of small text.
          </P>
          <CtaBox toolSlug="compress-pdf-to-50kb" toolName="Compress PDF to 50KB" />
          <H2>Always Open the Result</H2>
          <P>
            A file under 50KB is not always a file you can read. When the resolution falls below 72 DPI, the tool warns you that small text may be hard to read. Open the downloaded PDF, zoom in, and check names, numbers, stamps and signatures before you submit it.
          </P>
          <H2>How to Get a Clearer Page</H2>
          <P>
            Send only the page the form asks for. Pull it out with <Link href="/split-pdf" style={linkStyle}>Split PDF</Link> first, so the whole 50KB is spent on one page. If you are making the PDF from a phone photo, cut away the table and background with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> before you turn it into a PDF with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>. Less empty area means more of the limit goes to the text. If the form also accepts a JPG, <Link href="/compress-image-to-50kb" style={linkStyle}>Compress Image to 50KB</Link> is another option to try for a single page.
          </P>
          <H2>Text PDFs Are a Special Case</H2>
          <P>
            A PDF made by a word processor, with real text and no scans, is often already small. Our one-page text test file was only 5.5 KB. The tool saw it was under the limit and returned it unchanged. If a text PDF is over the limit and turning its pages into images would make it bigger, the tool gives you back your original and says so.
          </P>
          <H2>Other Limits to Know</H2>
          <P>
            Text in the compressed PDF cannot be selected or searched, because each page is now an image. The tool handles up to 60 pages and files up to 100MB. A password-protected PDF must be unlocked first with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>. If your form allows more room, use <Link href="/compress-pdf-to-100kb" style={linkStyle}>Compress PDF to 100KB</Link> or <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link>. Our guides on <Link href="/blog/how-to-compress-pdf-to-100kb" style={linkStyle}>getting a PDF under 100KB</Link> and on <Link href="/blog/how-to-split-pdf-extract-pages" style={linkStyle}>extracting pages from a PDF</Link> explain those cases.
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
