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

const post = getBlogPost("how-to-compress-pdf-to-150kb")!;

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
  { q: "Can any PDF be compressed to 150KB?", a: "No. Every page needs some space to stay readable, so a long or photo-heavy PDF may not fit. If the target can't be reached, the tool says so and shows the smallest size it managed. Send fewer pages, or use a larger limit if your form allows one." },
  { q: "Can I still select or search the text afterwards?", a: "No. To fit under a size limit each page is saved as an image, so text in the compressed PDF can't be selected or searched. Keep your original file." },
  { q: "Will the file fit if my form counts 1KB as 1024 bytes?", a: "Yes. The tool counts 1 KB as 1000 bytes, which is the stricter way. A file that fits this way also fits on a form that counts 1024 bytes." },
  { q: "What if my PDF is already under 150KB?", a: "The tool tells you it is already under the limit and makes no changes. The download is your original file." },
  { q: "Is my PDF uploaded to a server?", a: "No. The compression runs in your browser, so the file never leaves your device." },
];

export default function CompressPdfTo150kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Some application forms accept a certificate, mark sheet or ID proof only if the PDF is 150KB or less. A scan from a phone or a scanner is usually much larger. To fix it, open the free <Link href="/compress-pdf-to-150kb" style={linkStyle}>Compress PDF to 150KB</Link> tool and drop in your file. It keeps the best quality that fits under 150KB and shows the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target size box is already set to 150 KB. Drop your PDF on the box, or tap the box to choose a file. The tool accepts a PDF of up to 60 pages and 100MB. It then shows the new size, the page count, and the resolution and quality it used. Check the size, then press Download PDF. The saved file keeps your file name with -150kb added at the end.
          </P>
          <CtaBox toolSlug="compress-pdf-to-150kb" toolName="Compress PDF to 150KB" />
          <H2>How the Tool Reaches 150KB</H2>
          <P>
            The tool rebuilds every page as a JPG image inside a new PDF. It starts at up to 150 DPI and looks for the highest quality that fits under your limit. Only if that is not enough does it step down to a lower resolution and try again. All of this runs in your browser, so the file is not uploaded anywhere.
          </P>
          <P>
            The result line shows the DPI and the quality as a percentage. If the pages had to be made very small, the tool shows a warning that the file may be hard to read.
          </P>
          <H2>Fewer Pages Give a Sharper Result</H2>
          <P>
            The 150KB is shared by all pages. One page gets the whole limit. Four pages get about a quarter each, so each page is saved at a lower resolution. Send only the pages the form asks for. Use <Link href="/split-pdf" style={linkStyle}>Split PDF</Link> to keep those pages and leave out the rest, then compress the smaller file. Our guide on <Link href="/blog/how-to-delete-pages-from-pdf" style={linkStyle}>how to delete pages from a PDF</Link> shows the steps.
          </P>
          <H2>The Limits You Should Know</H2>
          <P>
            Text in the compressed PDF is not selectable or searchable, because each page is now an image. That is fine for an upload form, but keep your original. If the PDF is password-protected, the tool asks you to unlock it first. You can do that with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link> if you know the password.
          </P>
          <P>
            A PDF that is mostly typed text is already compact, and turning its pages into images can make it bigger. If the tool cannot get such a file under the limit, it gives you back your original and says so.
          </P>
          <H2>If It Won't Fit</H2>
          <P>
            When the PDF has too many pages for 150KB, the tool shows the smallest size it reached. Remove pages and try again. Or, if your form allows a larger file, type a new number in the target size box and press the button next to it. You can type any limit from 20 KB up. If your form has a stricter limit, read our guide on <Link href="/blog/how-to-compress-pdf-to-100kb" style={linkStyle}>how to compress a PDF to 100KB</Link>.
          </P>
          <P>
            Before you upload, open the result and check that seals, stamps, signatures and small print are still readable.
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
