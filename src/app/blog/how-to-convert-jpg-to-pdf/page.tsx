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

const post = getBlogPost("how-to-convert-jpg-to-pdf")!;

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
  { q: "How do I put several photos into one PDF?", a: "Open JPG to PDF, add all the photos, drag them into the right order and press Convert. Each photo becomes one page of a single PDF." },
  { q: "Which image types can I add?", a: "JPG, PNG, WebP and BMP. HEIC photos from an iPhone are not supported here. Convert them with HEIC to JPG first." },
  { q: "Does the tool lower the quality of my photos?", a: "A normal upright JPG and a PNG are placed in the PDF as they are. Other types, and JPG photos that carry a rotation tag, are saved again as JPG at 92% quality." },
  { q: "Why is my small image not filling the page?", a: "The tool shrinks large images to fit the page but does not enlarge small ones. Choose Fit to Image to make the page the same size as the picture." },
  { q: "Are my photos uploaded to a server?", a: "No. The PDF is built in your browser, so the photos stay on your device." },
];

export default function JpgToPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many forms ask for one PDF, but what you have is a set of phone photos: the pages of a contract, a few receipts, or both sides of an ID card. The free <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> tool puts them into a single PDF, one image per page. It runs in your browser, so the photos are not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop your images on the page or click to choose them. You can select many at once, and the Add More button lets you bring in others later. Each image shows as a small preview with its pixel size and file size. Drag the previews to put them in order. The first one becomes page 1. Remove a wrong image with the X on its corner. Then press Convert and download the PDF. The file takes its name from your first image.
          </P>
          <H2>Page Size, Orientation and Margin</H2>
          <P>
            There are three page sizes. A4 and US Letter give standard pages that print well. Fit to Image makes each page the same size as its picture, which suits screenshots and photos you will only view on a screen. With A4 or US Letter you can set the orientation to Portrait or Landscape. Auto, the default, turns the page sideways for any image that is wider than it is tall. The margin slider goes from 0 to 72 points, which is one inch. It starts at 20.
          </P>
          <H2>How Images Are Placed</H2>
          <P>
            Each image sits in the centre of its page. A large image is scaled down to fit inside the margins. A small image is not enlarged, so a tiny picture stays small on an A4 page. Use Fit to Image if you want no empty space around it.
          </P>
          <CtaBox toolSlug="jpg-to-pdf" toolName="JPG to PDF" />
          <H2>Which Files Work</H2>
          <P>
            The tool takes JPG, PNG, WebP and BMP images, up to 50MB each. A normal upright JPG and a PNG are placed in the PDF as they are, without being compressed again. Other types are saved as JPG at 92% quality first. Phone photos often carry a hidden rotation tag. The tool reads it and turns the photo the right way up, so pages do not come out sideways. HEIC photos from an iPhone are not supported here. Change them with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. For other formats, see our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>converting images between formats</Link>.
          </P>
          <H2>Get Clean Pages from Phone Photos</H2>
          <P>
            Photograph each page flat, in even light, and fill the frame. Then cut away the table and background with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> before you add the photo. The page will look more like a scan, and the PDF will be easier to read.
          </P>
          <H2>If the PDF Is Too Big</H2>
          <P>
            Phone photos are large, so a PDF made from several of them can be many megabytes. If a form has a size limit, run the finished PDF through <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link>, or type an exact limit in <Link href="/compress-pdf-to-200kb" style={linkStyle}>Compress PDF to 200KB</Link>. Our guide on <Link href="/blog/file-size-too-large-upload-fix" style={linkStyle}>fixing a file that is too large to upload</Link> covers the other options. If you already have separate PDF files and want to join them, use <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link>.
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
