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

const post = getBlogPost("how-to-merge-pdf-and-jpg-into-one-pdf")!;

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
  { q: "Can I add a JPG directly to Merge PDF?", a: "No. Merge PDF only accepts PDF files, and it shows a message that says the picture is not a PDF. Turn the photo into a PDF with JPG to PDF first, then merge the two PDFs." },
  { q: "Will the text in my PDF still be selectable?", a: "Yes. Merge PDF copies the pages as they are and does not compress them again. Text in your original PDF stays selectable. The photo pages are pictures, so they have no selectable text." },
  { q: "Can I put a photo in the middle of a PDF?", a: "Merge PDF joins whole files, so the photo goes before or after the PDF. To place it in the middle, cut the PDF into two parts with Split PDF, then merge the first part, the photo PDF and the second part in that order." },
  { q: "Can I use iPhone HEIC photos?", a: "Not directly. HEIC photos fail in JPG to PDF in most browsers. Convert them with the HEIC to JPG tool first, then add the JPG files." },
  { q: "Are my files uploaded to a server?", a: "No. Both tools work in your browser, and your PDF and photos stay on your device. The tools are free with no signup. The site is paid for by ads." },
];

export default function MergePdfAndJpgPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many upload forms have one box and accept one file. But your papers are often in different formats. The form you filled in is a PDF, and your ID card or receipt is a photo on your phone. The answer is to make one PDF that holds everything. You can do this in two short steps: turn the photos into a PDF with <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link>, then join the files with <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link>. Both tools are free and run in your browser, so nothing is uploaded.
          </P>
          <H2>Why It Takes Two Steps</H2>
          <P>
            Merge PDF only accepts PDF files. If you drop a JPG on it, the tool shows a message that says the file is not a PDF. So every photo must become a PDF page first. This is quick, and you can put all your photos into one PDF at the same time.
          </P>
          <H2>Step 1: Turn the Photos into a PDF</H2>
          <P>
            Open JPG to PDF and drop your photos on the box, or click the box to choose them. JPG, PNG and WebP pictures all work. Each photo becomes one page. Drag the small previews into the order you want. Then choose a page size: A4, US Letter or Fit to Image. If your other PDF uses A4 pages, choose A4 here too, so all pages in the final file have the same size. Click the Convert button, then click Download PDF. The file is named after your first photo. Our guide on <Link href="/blog/how-to-convert-jpg-to-pdf" style={linkStyle}>combining photos into one PDF</Link> explains the page size and margin settings in more detail.
          </P>
          <H2>Step 2: Merge the Two PDFs</H2>
          <P>
            Open Merge PDF and add your original PDF and the new photo PDF. Each file shows a small preview of its first page, its size and its page count. Drag the files into the order you want. They are joined from top to bottom, so put the file that should come first at the top. Click Merge, then click Download Merged PDF.
          </P>
          <CtaBox toolSlug="merge-pdf" toolName="Merge PDF" />
          <H2>What Stays the Same</H2>
          <P>
            Merge PDF copies the pages as they are. It does not compress them again. Text in your original PDF stays selectable, and your photos keep their quality. Fillable form fields are carried into the merged file in most cases, but open the result and check them. Bookmarks from the original files are not kept. For more tips, read our guide on <Link href="/blog/how-to-merge-pdf-files-free" style={linkStyle}>merging PDF files</Link>.
          </P>
          <H2>If the Photo Must Go in the Middle</H2>
          <P>
            Merge PDF moves whole files, not single pages. To place a photo between two pages of a PDF, cut the PDF into two parts with <Link href="/split-pdf" style={linkStyle}>Split PDF</Link>. Then merge three files in this order: the first part, the photo PDF and the second part.
          </P>
          <H2>If the Final PDF Is Too Large</H2>
          <P>
            Phone photos are large, and merging does not make anything smaller. The merged file is about as large as all its parts together. If the form has a size limit, run the merged file through <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link>. For a strict limit, use a size tool such as <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link>. Note that the size tools rebuild every page as a picture, so the text in the result is no longer selectable.
          </P>
          <H2>Common Problems</H2>
          <P>
            If a PDF needs a password to open, the merge stops with a message. Remove the password first with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>, using the password you know. HEIC photos from an iPhone fail in JPG to PDF in most browsers, so convert them with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If a photo page comes out sideways in the final file, fix it with <Link href="/rotate-pdf" style={linkStyle}>Rotate PDF</Link>.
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
