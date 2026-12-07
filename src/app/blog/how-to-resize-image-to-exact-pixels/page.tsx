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

const post = getBlogPost("how-to-resize-image-to-exact-pixels")!;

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
  { q: "Why does my photo look stretched after resizing?", a: "The new width and height have a different shape from the original photo. When the lock is off, the resizer fills the exact box you typed, so a wide photo squeezed into a square looks thin. Crop to the right shape first, then resize." },
  { q: "Can I make an image bigger?", a: "Yes. Type larger numbers, or set Percentage above 100%. The image gets more pixels but no new detail, so a big increase looks soft. The longest side can be up to 16,384 pixels." },
  { q: "Does resizing change the file size in KB?", a: "Fewer pixels usually means a smaller file, but the Image Resizer does not aim at a KB limit. If a form says something like 600 × 600 pixels and under 100KB, use a compress-to-KB tool and fill in its Exact size boxes." },
  { q: "Can I resize an iPhone HEIC photo?", a: "Not directly. Convert it with HEIC to JPG first, then resize the JPG." },
  { q: "Is my image uploaded anywhere?", a: "No. Resizing runs in your browser, so your photo stays on your device." },
];

export default function ResizeImageToExactPixelsPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many forms and websites ask for an image of an exact size, such as 600 × 600 pixels or 1080 × 1080 pixels. To get there, open the free <Link href="/image-resizer" style={linkStyle}>Image Resizer</Link>, choose Exact Size and type the width and height. The hard part is not the numbers. It is keeping the picture from looking stretched. This guide shows how.
          </P>
          <H2>Width, Height and Shape</H2>
          <P>
            Every image has a width and a height in pixels. Together they give it a shape, called the aspect ratio. A photo of 4000 × 3000 pixels has a 4:3 shape. A 600 × 600 image is a square, or 1:1. If you resize a 4:3 photo to a square without cutting anything off, the picture has to be squeezed. Faces look thin and circles become ovals. So first check whether the size you need has the same shape as your photo.
          </P>
          <H2>Same Shape: Resize With the Lock On</H2>
          <P>
            If you only need a smaller or larger copy of the same picture, keep the lock button on. Type the width you want and the tool works out the height for you, so nothing is stretched. You can also use the Percentage slider, from 10% to 200%. When you add an image, the boxes start at its current size, which tells you where you are starting from.
          </P>
          <H2>New Shape: Crop First, Then Resize</H2>
          <P>
            If the size you need has a different shape, cut the photo to that shape first. Open <Link href="/image-crop" style={linkStyle}>Image Crop</Link> and pick a ratio. It has 1:1, 4:3, 16:9, 3:2 and 2:3, plus a free mode for any other shape. Move the box so your subject sits in the middle, apply the crop and download it. Then open the Image Resizer, add the cropped image, turn the lock off and type the exact width and height. Because the shapes now match, or are very close, the result does not look stretched.
          </P>
          <CtaBox toolSlug="image-resizer" toolName="Image Resizer" />
          <H2>Exact Pixels and a KB Limit Together</H2>
          <P>
            Some forms ask for both, for example a set number of pixels and a file under 100KB. The Image Resizer does not aim at a file size. Use a tool such as <Link href="/compress-image-to-100kb" style={linkStyle}>Compress Image to 100KB</Link> instead and fill in its optional Exact size boxes. It fills that size, trims the edges evenly from the centre so nothing is stretched, and saves a JPG under the limit. Each side can be from 16 to 8000 pixels. Our guide on <Link href="/blog/how-to-compress-image-to-50kb" style={linkStyle}>getting a photo under 50KB or 20KB</Link> covers smaller limits.
          </P>
          <H2>Other Settings Worth Knowing</H2>
          <P>
            The Social Media tab has ready sizes, such as 1080 × 1080 for an Instagram post and 1280 × 720 for a YouTube thumbnail. These fill the size and trim the edges from the centre, so check that nothing important is cut off. For output, Keep Original saves PNG as PNG and WebP as WebP, and other images as JPG. You can also choose JPEG, PNG or WebP yourself. The Quality slider changes JPEG and WebP files only. You can add several images at once and download them all as a ZIP file.
          </P>
          <H2>Common Problems</H2>
          <P>
            If an iPhone photo will not open, it is probably HEIC. Convert it with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If the result looks blurry, you probably made it much bigger than the original. Start from the original file, not a copy a chat app has already made smaller. For signatures, see <Link href="/blog/how-to-resize-signature-for-online-form" style={linkStyle}>how to resize a signature for an online form</Link>.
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
