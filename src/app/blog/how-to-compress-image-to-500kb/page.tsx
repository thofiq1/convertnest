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

const post = getBlogPost("how-to-compress-image-to-500kb")!;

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
  { q: "Will a photo look worse at 500KB?", a: "Usually you will not notice at normal viewing size. 500KB is a generous limit, so the tool can keep a high JPG quality. The preview shows the quality and pixel size it used, so check it before you download." },
  { q: "Does the tool change the pixel size?", a: "Only when it has to. If the image fits under 500KB at a sensible quality, the dimensions stay the same. Otherwise the tool makes the picture smaller step by step until it fits." },
  { q: "My photo is already under 500KB. What happens?", a: "If it is a JPG that is already under the limit, the tool gives you the same file back without compressing it again. A PNG or WebP is saved as a JPG under the limit." },
  { q: "Which file types work?", a: "JPG, PNG and WebP. The result is always a JPG. HEIC photos from an iPhone need converting with HEIC to JPG first. Clear areas of a PNG become white." },
  { q: "Is my image uploaded to a server?", a: "No. The compression runs in your browser, so the image never leaves your device." },
];

export default function CompressImageTo500kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Marketplace listings, website builders, job portals and email systems often cap a picture at 500KB. A photo from a phone camera is usually several times larger than that. To get under the limit, open the free <Link href="/compress-image-to-500kb" style={linkStyle}>Compress Image to 500KB</Link> tool and drop in your picture. You get a JPG under 500KB at the highest quality that fits, and you see the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 500 KB. Drop your image on the page, or tap the box to choose a file. The tool works on one image at a time. The result card shows the new file size, the original size, the pixel dimensions and the JPG quality used. Press Download JPG to save it. The file name ends in -500kb, so it is easy to find later.
          </P>
          <H2>How the Tool Reaches 500KB</H2>
          <P>
            First it looks for the highest JPG quality that fits under the limit at the full pixel size. If that quality would be too low to look good, it makes the picture a little smaller and tries again. It repeats this until the result fits. A small picture often keeps its full dimensions, and a large camera photo may come out with fewer pixels. The result card tells you which happened. The tool also counts 1 KB as 1000 bytes, the stricter of the two common ways to count, so the file fits whichever way the website counts.
          </P>
          <CtaBox toolSlug="compress-image-to-500kb" toolName="Compress Image to 500KB" />
          <H2>If the Site Also Asks for Pixel Dimensions</H2>
          <P>
            Some listing and profile pages want a set width and height as well as a size limit. Type both numbers in the optional Exact size boxes and press Apply new settings. The picture is scaled to fill that shape and the edges that do not fit are cut off evenly, so keep the subject in the middle. To choose the cut yourself, use <Link href="/image-crop" style={linkStyle}>Image Crop</Link> first.
          </P>
          <H2>When 500KB Is the Wrong Tool</H2>
          <P>
            If you have many photos and no fixed limit, <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> handles several files at once and lets you set the quality and a maximum width yourself. Our guide on <Link href="/blog/how-to-reduce-image-size-for-website" style={linkStyle}>reducing image size for a website</Link> explains those settings. If you need to keep a transparent background, this tool will not do it, because it saves a JPG and fills clear areas with white. If your file is a PDF and not a picture, use <Link href="/compress-pdf-to-500kb" style={linkStyle}>Compress PDF to 500KB</Link>.
          </P>
          <H2>File Types and Other Limits</H2>
          <P>
            The tool accepts JPG, PNG and WebP and always saves a JPG. Convert iPhone HEIC photos with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If your limit is lower, there are matching tools for <Link href="/compress-image-to-300kb" style={linkStyle}>300KB</Link> and 200KB, with a short guide on <Link href="/blog/how-to-compress-image-to-200kb" style={linkStyle}>compressing an image to 200KB</Link>. You can also type any other number in the target box. Nothing is uploaded: the work happens in your browser. The site is free and shows ads.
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
