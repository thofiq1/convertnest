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

const post = getBlogPost("how-to-compress-image-without-losing-quality")!;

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
  { q: "Can I compress a JPG with no quality loss at all?", a: "No. Saving a JPG at a lower quality always removes some detail. The aim is a loss you cannot see at normal size. Compare the result with your original before you use it." },
  { q: "Why did my PNG not get smaller?", a: "With Keep Original, a PNG stays a PNG, and the Quality slider has no effect on PNG. Choose JPEG or WebP as the Output Format, or set a Max Width, then click Re-compress with new settings." },
  { q: "Can I compress many images at once?", a: "Yes. Add all of them together. The same settings apply to every image, and you can download them in one ZIP file. Each image can be up to 50 MB." },
  { q: "Does the tool change the width and height of my image?", a: "Only if you choose a Max Width and your image is wider than that. The height changes in proportion, so the picture is not stretched." },
  { q: "Are my images uploaded to a server?", a: "No. The Image Compressor works in your browser, and your images stay on your device. It is free, and the site is paid for by ads." },
];

export default function CompressImageWithoutLosingQualityPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A photo from a phone or camera is often several megabytes. That is too big for many emails, websites and forms. You can make the file much smaller and keep a picture that looks the same at normal size. The <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> does this in your browser. It is free, and your images are not uploaded.
          </P>
          <H2>What &quot;Without Losing Quality&quot; Really Means</H2>
          <P>
            JPG and WebP files get smaller by removing fine detail. So the real goal is a loss that your eyes do not notice. If you push the quality very low, you start to see blocky areas and soft edges. The right setting is the lowest one where you still cannot see a difference.
          </P>
          <H2>How to Compress an Image</H2>
          <P>
            Open the Image Compressor and drop your images on the box, or click the box to choose them. The tool compresses each image right away at 75% quality. Each row shows the size before and after, and how much was saved. Click the arrow on a row to download that image. If you added several images, the large button at the bottom downloads all of them in one ZIP file.
          </P>
          <CtaBox toolSlug="image-compressor" toolName="Image Compressor" />
          <H2>Find the Best Quality Setting</H2>
          <P>
            The Quality slider moves in steps of 5, from 10% to 100%. A lower number gives a smaller file. After you move the slider, click the button named Re-compress with new settings, because the images do not change until you do. Then compare the new file with your original. If you see no difference, try a lower number. If the picture looks rough, go back up one step.
          </P>
          <H2>Make the Picture Narrower</H2>
          <P>
            A phone photo is often wider than a screen needs, and fewer pixels mean a smaller file. Under Max Width you can choose 3840, 1920, 1280, 800 or 400 pixels. The height changes in proportion, so nothing is stretched. A small image is never made larger. If you need an exact width and height, read our guide on <Link href="/blog/how-to-resize-image-to-exact-pixels" style={linkStyle}>resizing an image to exact pixels</Link>.
          </P>
          <H2>Pick the Output Format</H2>
          <P>
            The Output Format list has three choices: Keep Original, JPEG and WebP. With Keep Original, a PNG stays a PNG. PNG keeps every pixel exactly, so the Quality slider does not change a PNG. To shrink a PNG photo, choose JPEG or WebP. WebP usually gives the smallest file, but not every form accepts it. JPEG cannot store a transparent background, so transparent areas become white.
          </P>
          <H2>When the File Does Not Get Smaller</H2>
          <P>
            Some images are already well compressed. If saving the image again does not make it smaller, the tool gives you back your original file and shows the note &quot;Already optimized, kept original&quot;.
          </P>
          <H2>If You Need an Exact Size in KB</H2>
          <P>
            This tool works by quality, not by a target size. If a form asks for a file under a fixed limit, use a size tool such as <Link href="/compress-image-to-100kb" style={linkStyle}>Compress Image to 100KB</Link>. It gives you a JPG under the limit. Our guide on <Link href="/blog/how-to-compress-image-to-200kb" style={linkStyle}>compressing an image to 200KB</Link> explains more.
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
