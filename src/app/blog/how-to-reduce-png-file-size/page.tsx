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

const post = getBlogPost("how-to-reduce-png-file-size")!;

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
  { q: "Why is my PNG the same size after compressing?", a: "With Keep Original, a PNG is saved again as a PNG, and the Quality slider has no effect on a PNG. If the new file is not smaller, the tool returns your original. Set a Max Width or choose WebP, then click Re-compress with new settings." },
  { q: "Does WebP keep a transparent background?", a: "Yes. WebP can store transparency, and the tool keeps the clear areas when it saves a WebP. Only the JPEG output fills clear areas with white." },
  { q: "Will a narrower PNG look worse?", a: "It has fewer pixels, so it looks soft if you show it larger than its new width. For a logo or icon shown at a small size you will usually not see a difference. Keep your original file in case you need the full size later." },
  { q: "Can I shrink several PNG files at once?", a: "Yes. Add as many as you need. The same settings apply to all of them, and you can download each file or all of them in one ZIP." },
  { q: "Are my images uploaded to a server?", a: "No. The work happens in your browser, so the images never leave your device. The tool is free with no signup. The site is paid for by ads." },
];

export default function ReducePngFileSizePost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A PNG logo, screenshot or cut-out picture can be much larger than you expect. Many people put it through a compressor and get a file of the same size back. This guide explains why that happens. It also shows two ways to make a PNG smaller with the free <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> and keep the transparent background. The tool runs in your browser, and your pictures are not uploaded.
          </P>
          <H2>Why a PNG Does Not Shrink Like a JPG</H2>
          <P>
            A JPG gets smaller by removing fine detail, so it has a quality setting. A PNG keeps every pixel exactly, so it has no quality setting. In the Image Compressor, the Output Format list starts at Keep Original. With that choice a PNG is saved again as a PNG, and the Quality slider does not change it. If the new file is not smaller, the tool gives you back your original and shows the note &quot;Already optimized, kept original&quot;. To shrink a PNG you must change something else: the width or the format.
          </P>
          <H2>Way 1: Make the PNG Narrower</H2>
          <P>
            Fewer pixels mean a smaller file. Drop your PNG on the box, or click the box to choose it. Under Max Width, pick 3840, 1920, 1280, 800 or 400 pixels. Then click the button named Re-compress with new settings, because the image does not change until you do. The height changes in proportion, so nothing is stretched. The file is still a PNG, and the transparent background stays. Max Width only makes a wide image narrower. It never enlarges a small one. This way suits a logo or icon that is far wider than the place where it will be shown. For an exact width and height, read our guide on <Link href="/blog/how-to-resize-image-to-exact-pixels" style={linkStyle}>resizing an image to exact pixels</Link>.
          </P>
          <CtaBox toolSlug="image-compressor" toolName="Image Compressor" />
          <H2>Way 2: Save It as WebP</H2>
          <P>
            WebP is a newer format. Like PNG, it can store a transparent background. Like JPG, it gets smaller by removing fine detail. Choose WebP under Output Format and click Re-compress with new settings. Now the Quality slider works. It starts at 75% and moves in steps of 5, from 10% to 100%. A lower number gives a smaller file. Each row shows the size before and after, so you can see what you saved. Compare the result with your original before you use it. Also check that the website or program you are sending it to accepts WebP, because some do not.
          </P>
          <H2>If You Do Not Need Transparency</H2>
          <P>
            For a photo that was saved as PNG, JPEG is often the simplest fix. Choose JPEG under Output Format. JPEG cannot store transparency, so clear areas become white. Our guide on <Link href="/blog/how-to-convert-png-to-jpg" style={linkStyle}>converting PNG to JPG</Link> explains when this helps and when the JPG can turn out larger.
          </P>
          <H2>What the Tool Does Not Do</H2>
          <P>
            Some PNG programs shrink a file by cutting the number of colors in it. This tool does not do that. It also works by settings, not by a target size. If a form wants a file under a fixed limit, use a size tool such as <Link href="/compress-image-to-200kb" style={linkStyle}>Compress Image to 200KB</Link>. Those tools accept a PNG but always save a JPG, so a transparent background turns white.
          </P>
          <H2>Good to Know</H2>
          <P>
            You can add several PNG files at once. The same settings apply to all of them. Click the arrow on a row to download one file, or use the large button to download all of them in one ZIP. Each file name ends in -compressed. A saved copy does not keep extra data that was stored inside the old file. Each image can be up to 50 MB. The site is free and shows ads.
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
