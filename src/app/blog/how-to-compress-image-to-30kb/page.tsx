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

const post = getBlogPost("how-to-compress-image-to-30kb")!;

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
  { q: "Is 30KB enough for a passport-style photo?", a: "Yes, for a head and shoulders photo that is cropped close. The tool keeps the highest JPG quality that fits. A wide photo with a lot of background will be made smaller in pixels, so crop it first." },
  { q: "My form says 20KB to 30KB. What should I check?", a: "Look at the file size on the result card before you download. The tool aims for the highest quality under 30KB, so the result is normally close to the limit. If it is under your form's minimum, use a picture that is cropped less tightly." },
  { q: "Does the tool change the pixel size of my picture?", a: "Only when it has to. If the image fits under 30KB at a sensible JPG quality, the pixel size stays the same. If not, the tool shrinks the picture in steps until it fits. The result card shows the final dimensions." },
  { q: "Which file types can I use?", a: "JPG, PNG and WebP. The result is always a JPG. HEIC photos from an iPhone need converting with HEIC to JPG first. Clear areas of a PNG become white." },
  { q: "Is my photo or signature uploaded to a server?", a: "No. The compression runs in your browser, so the picture never leaves your device." },
];

export default function CompressImageTo30kbPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Many recruitment and exam forms ask for a photo or a signature under 30KB. A picture from a phone camera is many times larger than that, so the form rejects it. To fix it, open the free <Link href="/compress-image-to-30kb" style={linkStyle}>Compress Image to 30KB</Link> tool and drop in your picture. You get a JPG under 30KB at the highest quality that fits, and you see the final size before you download.
          </P>
          <H2>Step by Step</H2>
          <P>
            The target box is already set to 30 KB. Drop your image on the page, or tap the box to choose a file. The tool works on one image at a time, so do the photo and the signature one after the other. The result card shows a preview, the new file size, the original size, the pixel dimensions and the JPG quality used. Press Download JPG to save it. The file name ends in -30kb, so you can tell it apart from the original.
          </P>
          <H2>For a Photo of Your Face</H2>
          <P>
            The 30KB is shared across the whole picture. Wall, sky or furniture around you takes space away from your face. Cut the picture down to your head and shoulders with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> first, then compress. Use even light and a plain background. A bright, clean photo compresses better than a dark, grainy one. Always start from the original picture, not from a copy that a chat app has already made smaller.
          </P>
          <CtaBox toolSlug="compress-image-to-30kb" toolName="Compress Image to 30KB" />
          <H2>For a Signature</H2>
          <P>
            Sign with a dark pen on plain white paper and take the photo in good light, with no shadow from your hand or phone. Crop close to the ink before you compress. A signature is mostly flat white space, so it fits under 30KB easily when it is cropped. Our guide on <Link href="/blog/how-to-resize-signature-for-online-form" style={linkStyle}>resizing a signature for an online form</Link> has more tips.
          </P>
          <H2>When the Form Also Gives Pixel Dimensions</H2>
          <P>
            Some forms give a width and height in pixels as well as the 30KB limit. Type both numbers in the optional Exact size boxes and press Apply new settings. The picture is scaled to fill that shape, and the edges that do not fit are cut off evenly on both sides. Keep your face or signature in the middle so it is not cut. Read the numbers on the form itself, because every form sets its own rules.
          </P>
          <H2>How the Tool Reaches 30KB</H2>
          <P>
            First it looks for the highest JPG quality that fits under the limit at the full pixel size. If that quality would be too low to look good, it makes the picture a little smaller and tries again. It repeats this until the result fits. If the image needed heavy compression, a note under the result suggests cropping first. A JPG that is already under 30KB comes back as the same file. The tool counts 1 KB as 1000 bytes. That is the stricter of the two common ways to count, so the file fits whichever way the website counts.
          </P>
          <H2>File Types and Other Limits</H2>
          <P>
            The tool accepts JPG, PNG and WebP and always saves a JPG. Clear areas of a PNG become white. Convert iPhone HEIC photos with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first. If your limit is different, type another number in the target box, or read our guides on <Link href="/blog/how-to-compress-image-to-20kb" style={linkStyle}>compressing an image to 20KB</Link> and <Link href="/blog/how-to-compress-image-to-50kb" style={linkStyle}>getting a photo under 50KB</Link>. Nothing is uploaded: the work happens in your browser. The site is free and shows ads.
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
