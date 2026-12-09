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

const post = getBlogPost("how-to-crop-image-to-square")!;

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
  { q: "Does cropping lower the quality of my photo?", a: "The part you keep stays at its original pixel size, so nothing is stretched or shrunk. A PNG result keeps full detail. A JPG result is saved again at high quality (92%)." },
  { q: "How do I get an exact size like 600 x 600 pixels?", a: "Crop to a square first. Then open the cropped file in Image Resizer, turn the lock off, and type 600 for both width and height." },
  { q: "Can I crop a HEIC photo from my iPhone?", a: "If the tool cannot open your HEIC file, change it to JPG first with the HEIC to JPG tool. Then crop the JPG." },
  { q: "What format is the cropped file?", a: "With Keep Original, PNG stays PNG and WebP stays WebP. Other formats, such as JPG, BMP and GIF, are saved as JPG. You can also choose JPEG or PNG yourself." },
  { q: "Is my photo uploaded to a server?", a: "No. The crop is done in your browser, so the photo never leaves your device." },
];

export default function CropImageToSquarePost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A square photo has the same width and height. This shape is also called 1:1. Many profile pictures, shop listings and online forms ask for it, but phone cameras take wide or tall photos. To fix this for free, open the <Link href="/image-crop" style={linkStyle}>Image Crop</Link> tool, choose 1:1 (Square), place the box and download the result. It works in your browser, so the photo is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop your photo on the page or click to choose it. The tool reads JPG, PNG, WebP, BMP and GIF files. Open the Aspect Ratio menu and choose 1:1 (Square). A square box appears in the middle of the photo, and the area outside it turns dark. Drag the box to move it. Drag a corner or an edge handle to make it bigger or smaller. The box stays square while you drag. Press Apply Crop, check the Cropped Result, then press Download Cropped Image. The new file keeps the old name with &quot;-cropped&quot; added, so your original stays as it was.
          </P>
          <H2>Where to Place the Box</H2>
          <P>
            The dark area will be cut away, so make sure nothing important is in it. For a profile picture, put the face in the middle and leave some space above the hair. Many sites show a profile picture as a circle cut from the square, so anything in the corners can disappear. For a product photo, leave a little empty space on every side. The thin lines inside the box split it into thirds. They help you center the subject.
          </P>
          <CtaBox toolSlug="image-crop" toolName="Image Crop" />
          <H2>Check the Pixel Size</H2>
          <P>
            Cropping cuts the picture. It does not resize it. The Crop Size numbers show the width and height of your square in pixels as you drag, so you can see how big the result will be. If they are smaller than the size your site asks for, make the box bigger or start from a larger photo. One thing to know: in our tests on 9 December 2026, the two numbers were sometimes one pixel apart, for example 533 x 534. You cannot see this difference, but a strict form may notice it. If a form needs exact numbers, for example 600 x 600, crop first. Then open the cropped file in the <Link href="/image-resizer" style={linkStyle}>Image Resizer</Link>, turn the lock off and type both numbers. Our guide on <Link href="/blog/how-to-resize-image-to-exact-pixels" style={linkStyle}>resizing an image to exact pixels</Link> explains that step.
          </P>
          <H2>Choose the Output Format</H2>
          <P>
            The Output Format menu has three choices. Keep Original saves a PNG as PNG and a WebP as WebP. Every other format is saved as JPG. JPEG always gives a JPG, which most forms accept. PNG keeps full detail and keeps see-through areas. In a JPG, see-through areas turn white. An animated GIF becomes a still picture.
          </P>
          <H2>If the File Is Still Too Big</H2>
          <P>
            A square photo from a phone can still be a large file. If your form has a limit in KB, crop first, then shrink the file with a size tool such as <Link href="/compress-image-to-100kb" style={linkStyle}>Compress Image to 100KB</Link>. Our guide on <Link href="/blog/how-to-compress-image-to-100kb" style={linkStyle}>compressing an image to 100KB</Link> shows what to expect. If an iPhone photo will not open, it may be a HEIC file. Change it with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first.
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
