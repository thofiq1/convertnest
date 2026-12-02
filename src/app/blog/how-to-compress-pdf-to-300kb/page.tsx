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

const post = getBlogPost("how-to-compress-pdf-to-300kb")!;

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
  { q: "Will the text in my PDF still be selectable?", a: "No, not if the tool has to shrink the file. It saves each page as an image to reach the limit, so text can't be selected or searched. A PDF already under 300KB is returned unchanged." },
  { q: "How many pages can fit in 300KB?", a: "In our tests a 2-page scan fitted at 100 DPI and a 3-page scan at 72 DPI, both easy to read. A 5-page scan fitted at 60 DPI, where small print starts to soften." },
  { q: "My PDF is mostly typed text. Will it get smaller?", a: "Typed PDFs are often small already. If yours is under 300KB the tool returns it unchanged, and if turning it into images would make it bigger the tool gives you the original back." },
  { q: "What if my PDF is password protected?", a: "Make an unlocked copy first with PDF Unlock, using the password you know, then compress that copy." },
  { q: "Is my PDF uploaded to a server?", a: "No. The PDF is processed in your browser and never leaves your device." },
];

export default function CompressPdfTo300kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            300KB is a common limit for scanned documents on application and visa forms. To get a PDF under it, open the free <Link href="/compress-pdf-to-300kb" style={linkStyle}>Compress PDF to 300KB</Link> tool and drop in your file. The tool shows the final size, the page count and the resolution it used before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 300 KB. Drop your PDF on the page or tap to choose it, and wait a few seconds while the pages are processed. Check the size and resolution shown, then press Download. A PDF that is already under 300KB is returned as it is.
          </P>
          <H2>What to Expect</H2>
          <P>
            We ran the tool on four test files (November 2026). A 2-page scan of 1.5MB came out at 286.5 KB at 100 DPI. A 3-page scan of 2.0MB came out at 284.7 KB at 72 DPI. A 5-page scan of 3.2MB came out at 292.0 KB at 60 DPI, where small print starts to soften. A 26-page typed PDF of 116.1 KB was already under the limit and was returned unchanged. As a rough guide, 300KB suits scans of one to three pages.
          </P>
          <CtaBox toolSlug="compress-pdf-to-300kb" toolName="Compress PDF to 300KB" />
          <H2>The Trade-off</H2>
          <P>
            To hit an exact size, the tool draws each page as an image and rebuilds the PDF from those images, starting sharp and stepping the resolution down only as far as needed. Text becomes part of the picture, so it can't be selected or searched afterwards. That is normally fine for a form upload. Keep your original file for everything else.
          </P>
          <H2>If It Won't Fit Well</H2>
          <P>
            Upload fewer pages: <Link href="/split-pdf" style={linkStyle}>Split PDF</Link> keeps only the pages the form asks for. Scan in black and white or greyscale if your scanner app allows it, because colour scans are much larger. If the form allows a bigger file, <Link href="/compress-pdf-to-500kb" style={linkStyle}>Compress PDF to 500KB</Link> keeps more detail, and for a tighter limit there is <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link>.
          </P>
          <H2>Locked Files and Phone Photos</H2>
          <P>
            Unlock a password-protected PDF first with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>. If your pages are phone photos, combine them with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> and then compress the result.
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
