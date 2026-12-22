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

const post = getBlogPost("how-to-compress-image-to-10kb")!;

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
  { q: "Is 10KB enough for a signature?", a: "Usually, yes. A signature on white paper is mostly flat white space, and that compresses well. Crop close to the ink first, so the limit is not spent on empty paper." },
  { q: "Can I compress a normal photo to 10KB?", a: "You can, but 10KB is very small for a photo. The tool has to make the picture smaller in pixels, and it may look soft. A tight crop around the face helps." },
  { q: "Will the picture get smaller in pixels?", a: "It can. The tool keeps the original pixel size when the image fits at a good quality. If it does not fit, the tool makes the picture smaller in steps." },
  { q: "Can I use a PNG, WebP or HEIC file?", a: "JPG, PNG and WebP work directly, and the result is always a JPG. HEIC photos from an iPhone cannot be read by this tool, so convert them with HEIC to JPG first." },
  { q: "Is my image uploaded to a server?", a: "No. The compression runs in your browser, so the image stays on your device." },
];

export default function CompressImageTo10kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Some online forms accept a signature or thumbprint only if the file is 10KB or less. A phone photo is far larger than that. To fix it, open the free <Link href="/compress-image-to-10kb" style={linkStyle}>Compress Image to 10KB</Link> tool and drop in your picture. You get a JPG under 10KB, and you see the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target size box is already set to 10 KB. Drop your image on the box, or tap the box to choose a file. The tool then shows a preview, the new file size, the size in pixels and the JPG quality it used. Check that the preview is clear, then press Download JPG. The tool counts 1 KB as 1000 bytes. So the file fits if your form counts a KB as 1000 bytes, and also if it counts 1024.
          </P>
          <CtaBox toolSlug="compress-image-to-10kb" toolName="Compress Image to 10KB" />
          <H2>Crop First, Then Compress</H2>
          <P>
            At 10KB, every part of the picture uses some of the limit. Empty paper around a signature wastes it. Before you compress, cut the picture close to the ink with <Link href="/image-crop" style={linkStyle}>Image Crop</Link>. Sign with a dark pen on plain white paper, and take the photo in even light with no shadow. Start from the original photo, not from a copy that was already compressed. Our guide on <Link href="/blog/how-to-resize-signature-for-online-form" style={linkStyle}>resizing a signature for an online form</Link> shows the full process.
          </P>
          <H2>How the Tool Reaches 10KB</H2>
          <P>
            The tool looks for the highest JPG quality that fits under the limit. If that quality would be too low, the picture would look blocky. So the tool makes the picture a little smaller in pixels and tries again. It repeats these steps. It accepts a lower quality only when the picture would become very small. A JPG that is already under 10KB is not changed. If the result needed heavy compression, a note under the preview tells you to crop the picture and compress again.
          </P>
          <H2>If the Form Also Asks for Pixel Dimensions</H2>
          <P>
            Many forms give a width and height in pixels as well as a size limit. Type both numbers in the optional Exact size boxes and press the button to apply the new settings. Each number can be from 16 to 8000. The picture is scaled to fill that shape, and anything outside it is cut off equally from both sides. Then it is saved under the limit. If your picture has a very different shape, crop it to a similar shape first, so no ink is cut off.
          </P>
          <H2>File Types</H2>
          <P>
            The tool accepts JPG, PNG and WebP files. The result is always a JPG. A JPG cannot have see-through areas, so transparent parts of a PNG become white. The tool cannot read HEIC photos from an iPhone. Convert those with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first, then compress the JPG.
          </P>
          <H2>What 10KB Is Good For</H2>
          <P>
            10KB suits simple pictures: a signature, a thumbprint or a very small photo. It is too small for a full page of text or a detailed photo. If your form allows more, use a larger limit. Our guide on <Link href="/blog/how-to-compress-image-to-20kb" style={linkStyle}>compressing an image to 20KB</Link> covers the next step up. You can also type a different number in the target size box.
          </P>
          <H2>Check the Form's Other Rules</H2>
          <P>
            Some forms set a minimum size as well as a maximum. Compare the size shown on the page with both numbers. The tool only handles file size and pixel size. What the picture must show is decided by the form you are filling in, so read its instructions before you upload.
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
