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

const post = getBlogPost("how-to-delete-pages-from-pdf")!;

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
  { q: "Is there a delete button for pages?", a: "No. The Split PDF tool works the other way. You select the pages you want to keep, and it builds a new PDF from them. The pages you leave out are not in the new file." },
  { q: "Does deleting pages lower the quality?", a: "No. The pages you keep are copied into the new file as they are. Text stays selectable and images are not compressed again." },
  { q: "Is my original PDF changed?", a: "No. The tool makes a new file and adds -extracted to the name. Your original PDF stays as it was." },
  { q: "Can I delete pages from a password-protected PDF?", a: "If the PDF needs a password to open, remove the password first with the PDF Unlock tool. You must know the password. Then open the unlocked copy in Split PDF." },
  { q: "Is my PDF uploaded to a server?", a: "No. The PDF is opened and rebuilt in your browser, so the file stays on your device. PDFs up to 100 MB are accepted." },
];

export default function DeletePagesFromPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Your PDF has a blank page, a cover sheet or a page with private details, and you want to remove it before you send the file. Many free PDF readers can show a PDF but cannot delete a page. You do not need paid software for this. The <Link href="/split-pdf" style={linkStyle}>Split PDF</Link> tool builds a new PDF that holds only the pages you want. It runs in your browser, it is free, and your file is not uploaded.
          </P>
          <H2>How It Works: Keep the Pages You Want</H2>
          <P>
            The tool has no delete button. You select the pages to keep, and the tool copies them into a new PDF. The pages you did not select are left out. The result is the same as deleting them, and your original file is not changed.
          </P>
          <H2>Delete a Few Pages by Clicking</H2>
          <P>
            Open Split PDF and drop your PDF on the box, or click the box to choose the file. The tool shows a small picture of every page. Click Select All, so every page has a tick. Now click each page you want to delete. The tick goes away, and the line above the pages shows how many are still selected. Then click the Extract button and click Download. The new file has the name of your PDF with -extracted at the end.
          </P>
          <CtaBox toolSlug="split-pdf" toolName="Split PDF" />
          <H2>Delete Pages by Typing a Range</H2>
          <P>
            For a long PDF, typing is faster than clicking. Switch to the Page Range tab and type the pages you want to keep. For example, a PDF has 10 pages and you want to delete page 5. Type 1-4, 6-10 and click Extract Pages. Separate the parts with commas, and write the smaller page number first in each range. If you type a page that does not exist, the tool shows a message and does not make a file, so you cannot get the wrong pages by mistake.
          </P>
          <H2>What the New PDF Keeps</H2>
          <P>
            The pages you keep are copied as they are. Text stays selectable, and images are not compressed again. The pages stay in their original order. The new file is built from the pages only, so a bookmark list from the original PDF is not carried over. Open the new PDF once and check it before you send it.
          </P>
          <H2>If the PDF Does Not Open</H2>
          <P>
            A PDF that needs a password to open cannot be loaded. Remove the password first with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>, then try again. You must know the password. The tool accepts PDFs up to 100 MB.
          </P>
          <H2>After You Delete the Pages</H2>
          <P>
            Fewer pages often means a smaller file. If an upload form still says the file is too large, use a size tool such as <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link>. To get single pages as separate files, read our guide on <Link href="/blog/how-to-split-pdf-extract-pages" style={linkStyle}>splitting a PDF and extracting pages</Link>. To add pages from another file, read <Link href="/blog/how-to-merge-pdf-files-free" style={linkStyle}>how to merge PDF files</Link>.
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
