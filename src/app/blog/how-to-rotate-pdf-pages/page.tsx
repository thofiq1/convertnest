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

const post = getBlogPost("how-to-rotate-pdf-pages")!;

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
  { q: "How do I rotate just one page of a PDF?", a: "Open Rotate PDF, find the page in the preview grid and press the left or right arrow under it. Then press Apply Rotation and download the file. The other pages stay as they were." },
  { q: "How do I turn a page upside down, by 180 degrees?", a: "Press the same arrow twice. Each press turns the page 90 degrees." },
  { q: "Does rotating a PDF lower its quality?", a: "No. The tool changes the rotation setting of each page. It does not redraw or compress the page content, so text and images stay the same." },
  { q: "Can I still select text after rotating?", a: "Yes. The pages are not turned into images, so text that could be selected before can still be selected." },
  { q: "Is my PDF uploaded to a server?", a: "No. The rotation is done in your browser, so the file stays on your device." },
];

export default function RotatePdfPagesPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A scanned page comes out sideways. A phone scan saves one sheet upside down. In a PDF viewer you can turn the view, but the file itself often stays wrong, so the next person sees the same problem. The free <Link href="/rotate-pdf" style={linkStyle}>Rotate PDF</Link> tool turns the pages and saves a new PDF with the fix inside it. It runs in your browser, so the file is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop one PDF on the page or click to choose it. The tool shows a small preview of every page. Under each preview there are two arrow buttons. One turns that page 90 degrees to the left and the other 90 degrees to the right. The preview turns at once, so you can see the result. When the pages look right, press the Apply Rotation button and then Download Rotated PDF. The new file has the same name with -rotated added at the end.
          </P>
          <H2>Rotate One Page or All Pages</H2>
          <P>
            To fix a single page, use the arrows under that page only. To fix a whole document that was scanned the wrong way, use the Rotate All buttons at the top, 90° Left or 90° Right. You can mix both: turn every page first, then correct the one or two that are different. Pages you changed show their angle next to the page number, and a counter shows how many pages are modified. Reset All puts every page back to how it was.
          </P>
          <H2>Turning a Page Upside Down</H2>
          <P>
            There is no separate 180 degree button. Press the same arrow twice. Four presses bring the page back to the start.
          </P>
          <CtaBox toolSlug="rotate-pdf" toolName="Rotate PDF" />
          <H2>What Happens to the File</H2>
          <P>
            The tool changes the rotation setting stored for each page. It does not redraw the pages or compress them again. Text stays as text, so it can still be selected and searched if it could be before, and images keep their quality. If a page already had a rotation saved in the file, your turn is added to it.
          </P>
          <H2>Password-Protected PDFs</H2>
          <P>
            A PDF that needs a password to open cannot be loaded. The tool tells you to unlock it first. If you know the password, remove it with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link> and then rotate the pages. Our guide on <Link href="/blog/how-to-unlock-pdf-remove-password" style={linkStyle}>how to unlock a PDF</Link> explains the steps.
          </P>
          <H2>Limits and Related Tools</H2>
          <P>
            The tool works on one PDF at a time, up to 100MB. It shows a notice for files over 50MB, because loading the previews can be slow. Rotating does not change the order of pages and does not remove any. To take out pages you do not need, use <Link href="/split-pdf" style={linkStyle}>Split PDF</Link>. To join the rotated file with other PDFs, use <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link>. Our guide on <Link href="/blog/how-to-merge-pdf-files-free" style={linkStyle}>merging PDF files</Link> shows how. If the sideways pages came from phone photos, you can also turn them into a PDF with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>, which reads the rotation tag in each photo and places it the right way up.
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
