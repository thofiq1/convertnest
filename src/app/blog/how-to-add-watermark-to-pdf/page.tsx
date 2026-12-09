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

const post = getBlogPost("how-to-add-watermark-to-pdf")!;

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
  { q: "Can I put a watermark on only some pages?", a: "Not in one step. The tool adds the same watermark to every page. To mark only some pages, split them out with Split PDF, add the watermark to that part, and join the parts again with Merge PDF." },
  { q: "Can I use my logo as a watermark?", a: "No. This tool adds text only. You can type your name, company name or website as the watermark text instead." },
  { q: "Why does it say my characters are not supported?", a: "The watermark uses the standard Helvetica font, which covers basic Latin letters, numbers and common punctuation. Letters from other alphabets and emoji will not work, so remove them and try again." },
  { q: "Can someone remove my watermark?", a: "Possibly. A watermark is a visible label, not a lock. A person with a PDF editor may be able to delete or cover it. It works best as a clear signal of status or ownership." },
  { q: "Is my PDF uploaded to a server?", a: "No. The watermark is added in your browser, so the file never leaves your device." },
];

export default function AddWatermarkToPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A watermark is text printed lightly across a page, such as DRAFT, CONFIDENTIAL or SAMPLE. It tells every reader what the document is before they read a word. To add one for free, open the <Link href="/pdf-watermark" style={linkStyle}>PDF Watermark</Link> tool, drop in your PDF, type your text and download the new file. It works in your browser, so the file is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop your PDF on the page or tap to choose it. The tool shows the first page with a live preview of the watermark. Type your text in the Text box. The default is CONFIDENTIAL. Choose a position, adjust the size, opacity and color, and check the preview. Press Add Watermark, then Download Watermarked PDF. The new file keeps the old name with &quot;-watermarked&quot; added, so your original stays as it was.
          </P>
          <H2>The Settings Explained</H2>
          <P>
            Position has four choices. Diagonal runs the text corner to corner through the middle, the classic look for a draft. Center puts it flat across the middle. Top and Bottom place it near the edge, like a label or stamp. Font size goes from 12 to 72. Opacity goes from 10% to 100%: a low value lets the page text show through, and 100% makes the watermark solid. Color can be anything, but light gray is the safest choice for most documents.
          </P>
          <CtaBox toolSlug="pdf-watermark" toolName="PDF Watermark" />
          <H2>Good Watermark Text</H2>
          <P>
            Keep it short. One or two words read clearly from across a room, while a long sentence gets small and hard to read. Common choices are DRAFT for work that is not final, CONFIDENTIAL for private papers, SAMPLE or COPY for documents you share as an example, and your name or website for work you want credit for. If you send a copy of an ID or certificate, you can write who it is for, for example &quot;FOR BANK ACCOUNT ONLY&quot;. That makes the copy less useful if it reaches the wrong person.
          </P>
          <H2>Things to Know Before You Start</H2>
          <P>
            The same watermark goes on every page. Only text is supported, not images or logos, and only basic Latin characters. The original page content is not changed: text you could select before is still selectable after. If the PDF needs a password to open, remove it first with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>, using the password you already know. Keep your original file, because this tool cannot take a watermark back out.
          </P>
          <H2>Combine It With Other Tools</H2>
          <P>
            If you also need page numbers, add them with <Link href="/pdf-page-numbers" style={linkStyle}>PDF Page Numbers</Link> before or after the watermark; our guide on <Link href="/blog/how-to-add-page-numbers-to-pdf-free" style={linkStyle}>adding page numbers to a PDF</Link> explains the options. If you are joining several files, merge them first so one watermark covers the whole document. Our guide on <Link href="/blog/how-to-merge-pdf-files-free" style={linkStyle}>merging PDF files</Link> shows how.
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
