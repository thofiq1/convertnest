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

const post = getBlogPost("how-to-reduce-pdf-size-for-email")!;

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
  { q: "Which compression level is best for email?", a: "Start with Recommended. It saves the pages at 150 DPI, which is clear enough to read on a screen. If the file is still too big, try Minimum Size. If the pages look soft, try High." },
  { q: "Can I still select the text after compressing?", a: "No. Each page is saved again as a picture, so the text cannot be selected, searched or copied. Links and form fields stop working too. Keep your original file if you need them." },
  { q: "Why did my PDF not get smaller?", a: "A PDF that is mostly typed text is often small already. If the result would not be smaller, the tool gives you back your original file and marks it Already optimized." },
  { q: "Can I compress several PDFs at once?", a: "Yes. Add all of them together and click Compress. The same level applies to every file. Each file has its own download button. Each PDF can be up to 100 MB." },
  { q: "Is my PDF uploaded to a server?", a: "No. The PDF is compressed inside your browser and stays on your device. The tool is free with no signup, and the site is paid for by ads." },
];

export default function ReducePdfSizeForEmailPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            You attach a PDF to an email and get a message that the file is too large. The fix is to make the PDF smaller before you attach it. The <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link> tool does this in your browser. It is free, and your file is not uploaded.
          </P>
          <H2>Why a PDF Is Too Big for Email</H2>
          <P>
            Email services set a limit on the size of one message, and all the attachments count together. The PDFs that go over the limit are usually scans or files full of photos. Each page holds a large picture, often with far more detail than a screen needs. A PDF that is mostly typed text is usually small already.
          </P>
          <H2>How to Make a PDF Smaller for Email</H2>
          <P>
            Open Compress PDF. Under Compression Level, the Recommended level is already selected. Drop your PDF on the box, or click the box to choose it. Then click the Compress button. The tool works through the pages one by one, so a long file takes a little time. When it is done, you see the size before and after.
          </P>
          <CtaBox toolSlug="compress-pdf" toolName="Compress PDF" />
          <H2>Pick the Right Level</H2>
          <P>
            There are four levels. Recommended saves the pages at 150 DPI and is a good first try for email. Minimum Size uses 100 DPI and gives the smallest file, but text and pictures look softer. High uses 200 DPI and Maximum uses 300 DPI. These two keep more detail, so the file stays larger. To try another level, select it and click Compress again.
          </P>
          <H2>Check the Size, Then Attach</H2>
          <P>
            Compare the new size with the limit of your email service. If it fits, click Download Compressed PDF. The file name has -compressed added, so you can tell it from your original. Open the new file and read one page before you send it. If small text is hard to read, go up one level.
          </P>
          <H2>What Changes in the Smaller PDF</H2>
          <P>
            The tool saves every page again as a JPG picture. This is why scans shrink so well. The cost is that the text in the new file cannot be selected, searched or copied, and links and form fields no longer work. Send the small copy by email and keep your original.
          </P>
          <H2>If the PDF Is Still Too Big</H2>
          <P>
            Send only the pages the other person needs. <Link href="/split-pdf" style={linkStyle}>Split PDF</Link> puts the pages you pick into a new file, and you can compress that file. Our guide on <Link href="/blog/how-to-split-pdf-extract-pages" style={linkStyle}>splitting a PDF</Link> shows the steps. If the PDF needs a password to open, remove it with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link> first.
          </P>
          <H2>If You Need an Exact Size</H2>
          <P>
            This tool works by level, not by a target size. If you must stay under a fixed limit, use a size tool such as <Link href="/compress-pdf-to-500kb" style={linkStyle}>Compress PDF to 500KB</Link>. Our guide on <Link href="/blog/how-to-compress-pdf-to-500kb" style={linkStyle}>compressing a PDF to 500KB</Link> explains what fits.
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
