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

const post = getBlogPost("how-to-convert-html-to-pdf")!;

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
  { q: "Can I convert a web page by its URL?", a: "No. The tool converts HTML code that you paste. To save a live web page, open it in your browser, press Ctrl+P (Cmd+P on a Mac) and choose Save as PDF." },
  { q: "Why is the Convert to PDF button grey?", a: "You must press Preview first. If you edit the HTML after that, the preview closes, so press Preview again before you convert." },
  { q: "Why are my images missing in the PDF?", a: "Images with a short path like images/logo.png point to a file on your computer or server, so the preview cannot find them. Use the full web address of each image, starting with https://." },
  { q: "Does JavaScript in my HTML run?", a: "No. The preview does not run scripts. Anything that a script draws, such as a chart, will not show. Only the HTML and CSS are used." },
  { q: "Is my HTML uploaded to a server?", a: "No. The preview and the PDF are made in your browser, so your code is not sent to us." },
];

export default function ConvertHtmlToPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            You have some HTML code and you need it as a PDF. Maybe it is an invoice template, an email, a report or a page you wrote yourself. A PDF is easier to send, print and keep, and it looks the same on every device. To do this for free, open the <Link href="/html-to-pdf" style={linkStyle}>HTML to PDF</Link> tool, paste your code, press Preview, then press Convert to PDF. It works in your browser, so your code is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Paste your HTML into the box. If you only want to try the tool, press Load Sample to fill the box with a short example. Press Preview to see the page drawn below the buttons. Then press Convert to PDF. Your browser opens its print window. Choose &quot;Save as PDF&quot; as the destination (the printer), and save the file. The Convert to PDF button stays grey until you press Preview. If you change the code, the preview closes, so press Preview again.
          </P>
          <H2>Paper Size, Direction and Margins</H2>
          <P>
            Under PDF Settings you can pick the paper size: A4, Letter or Legal. A4 is the usual size in most countries. Letter is the usual size in the United States and Canada. Orientation sets the direction: Portrait is tall and Landscape is wide. Landscape is a good choice for wide tables. The &quot;Include page margins&quot; box adds a 15 mm empty border on every side. Turn it off if your design should reach the edge of the page. The print window of your browser may show its own paper and margin settings too. If the result looks wrong, check that they match.
          </P>
          <CtaBox toolSlug="html-to-pdf" toolName="HTML to PDF" />
          <H2>A Full Page or Only a Piece of Code</H2>
          <P>
            You can paste a full HTML document with its own styles. The tool uses it as it is. You can also paste only a piece, such as one table or a few paragraphs. In that case the tool puts your piece inside a simple page with a clean font, table borders and images that fit the page width. The tool also asks the browser to print background colors, so colored table headers and boxes should stay in the PDF.
          </P>
          <H2>What Does Not Work</H2>
          <P>
            The tool does not open a web address. It only converts code that you paste. To save a live web page, open that page in your browser, press Ctrl+P (Cmd+P on a Mac) and choose Save as PDF. Scripts do not run in the preview, so anything drawn by JavaScript will be missing. Images and style files must use a full web address that starts with https://. A short path such as images/logo.png points to a file the preview cannot reach, so that image will be empty.
          </P>
          <H2>After You Save the PDF</H2>
          <P>
            If you made several PDFs, you can join them into one file with the <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link> tool. Our guide on <Link href="/blog/how-to-merge-pdf-files-free" style={linkStyle}>merging PDF files</Link> shows the steps. If the PDF is too big to send by email or to upload, read our guide on <Link href="/blog/how-to-compress-pdf-without-losing-quality" style={linkStyle}>compressing a PDF without losing quality</Link>. For a long document, you can also <Link href="/blog/how-to-add-page-numbers-to-pdf-free" style={linkStyle}>add page numbers</Link>.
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
