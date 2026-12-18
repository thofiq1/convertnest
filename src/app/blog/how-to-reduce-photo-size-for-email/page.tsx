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

const post = getBlogPost("how-to-reduce-photo-size-for-email")!;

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
  { q: "What is a good photo size for email?", a: "For a photo that people will view on a screen, a Max Width of 1920 or 1280 pixels is usually enough. A lower width gives a smaller file. Look at one photo before you send it." },
  { q: "Can I shrink many photos at once?", a: "Yes. Add all of them together. The same settings apply to every photo, and you can download them in one ZIP file. Each photo can be up to 50 MB." },
  { q: "Will the smaller photo look worse?", a: "A JPG loses a little detail each time it is saved at a lower quality. At the starting setting of 75% most photos still look fine at normal size. Compare the result with your original." },
  { q: "Why did one photo not get smaller?", a: "Some photos are already well compressed. If saving the photo again does not make it smaller, the tool gives you back the original and shows the note \"Already optimized, kept original\". Choose a Max Width and click Re-compress with new settings." },
  { q: "Are my photos uploaded to a server?", a: "No. The Image Compressor works in your browser, and your photos stay on your device. It is free, and the site is paid for by ads." },
];

export default function ReducePhotoSizeForEmailPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            You attach a few photos to an email and get a message that the file is too large. The fix is to make each photo smaller before you attach it. The <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> does this in your browser. It is free, and your photos are not uploaded.
          </P>
          <H2>Why Photos Are Too Big for Email</H2>
          <P>
            Email services set a limit on the size of one message. All the attachments count together, so several photos add up fast. A photo from a phone or camera also has many more pixels than a screen needs. If the other person will only look at the photo on a screen, you can remove most of that extra size and they will not notice.
          </P>
          <H2>How to Make Photos Smaller for Email</H2>
          <P>
            Open the Image Compressor and drop all your photos on the box, or click the box to choose them. The tool compresses each photo right away at 75% quality. Then, under Max Width, choose 1920px. Click the button named Re-compress with new settings, because the photos do not change until you do. Each row shows the size before and after.
          </P>
          <CtaBox toolSlug="image-compressor" toolName="Image Compressor" />
          <H2>Check the Total Size</H2>
          <P>
            Above the list, the tool shows the total size of all your photos, before and after. Compare this number with the limit of your email service. If the total is still too big, choose 1280px as the Max Width, or move the Quality slider to a lower number. Then click Re-compress with new settings again. Open one photo before you send it. If it looks rough, go back up one step.
          </P>
          <H2>Download and Attach</H2>
          <P>
            Click the arrow on a row to download one photo. The file name has -compressed added, so you can tell it from your original. If you added several photos, the large button at the bottom downloads all of them in one ZIP file. You can attach the ZIP as a single file.
          </P>
          <H2>Photos from an iPhone</H2>
          <P>
            Many iPhone photos are HEIC files. If a row shows a message that HEIC is not supported, convert the photo with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first, then compress the JPG. Our guide on <Link href="/blog/heic-vs-jpg-difference-how-to-convert" style={linkStyle}>HEIC and JPG</Link> explains more.
          </P>
          <H2>Keep Your Original</H2>
          <P>
            The small copy is made for viewing on a screen. It has less detail than your original, so keep the original for printing. Also, a photo that the tool saves again loses its hidden EXIF data, such as the camera model and the GPS location. If the tool gives you back your original file, that data stays in it.
          </P>
          <H2>If You Need an Exact Size</H2>
          <P>
            This tool works by quality and width, not by a target size. If you need each photo under a fixed limit, use a size tool such as <Link href="/compress-image-to-500kb" style={linkStyle}>Compress Image to 500KB</Link>. It gives you a JPG under the limit. To learn more about the quality setting, read our guide on <Link href="/blog/how-to-compress-image-without-losing-quality" style={linkStyle}>compressing an image without losing quality</Link>.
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
