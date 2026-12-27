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

const post = getBlogPost("how-to-convert-bmp-to-jpg")!;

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
  { q: "Will the JPG be smaller than the BMP?", a: "In most cases, yes, because a BMP file usually stores its pixels with little or no compression. The tool shows the size before and after for each picture, so you can check before you download." },
  { q: "Does converting BMP to JPG lower the quality?", a: "A little. JPG removes some detail to make the file smaller. The Quality slider starts at 92%. If small text or thin lines look soft, move the slider higher and convert again, or choose PNG." },
  { q: "Can I convert many BMP files at once?", a: "Yes. Add all of them together, choose JPEG, and click Re-convert with new settings. You can then download every JPG in one ZIP file. Each image can be up to 50 MB." },
  { q: "Why does my BMP file show an error?", a: "The tool can only convert pictures that your browser can open. If the file is damaged, or it is a rare kind of BMP that the browser cannot read, an error appears next to its name." },
  { q: "Are my pictures uploaded to a server?", a: "No. The Image Converter works in your browser. Your pictures stay on your device." },
];

export default function ConvertBmpToJpgPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A BMP file is an old picture format. You may get one from Paint on Windows, from a scanner, or from an older program. Many upload forms and chat apps do not accept .bmp files, and the files are often very large. The fix is to change the format to JPG. The <Link href="/image-converter" style={linkStyle}>Image Converter</Link> does this in your browser. It is free, and your pictures are not uploaded.
          </P>
          <H2>BMP and JPG: The Short Difference</H2>
          <P>
            A BMP file usually stores every pixel with little or no compression. This keeps the picture exact, but it makes the file big. A JPG file removes a little detail to make the file much smaller. Almost every form, phone and program accepts JPG, so it is the safe choice when a site refuses your BMP.
          </P>
          <H2>How to Convert BMP to JPG</H2>
          <P>
            Open the Image Converter and drop your .bmp files on the box, or click the box to choose them. The tool starts with PNG as the output format, so the first result is a PNG. To get a JPG, choose JPEG under Convert To, then click the button named Re-convert with new settings. Each row now shows the size before and after, and the new ending .jpg. Click the arrow on a row to download that picture, or use the large button at the bottom to download all of them in one ZIP file.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>Choose the Quality</H2>
          <P>
            When JPEG is selected, a Quality slider appears. It starts at 92% and moves in steps of 5, from 10% to 100%. A lower number gives a smaller file with less detail. After you move the slider, click Re-convert with new settings again. For a scan with small text, keep the quality high so the letters stay clear.
          </P>
          <H2>What Stays the Same and What Changes</H2>
          <P>
            The picture keeps its width and height in pixels. Only the format changes. JPG cannot store transparency, so if a picture has see-through areas, the tool fills them with white. The new file also does not keep extra data that was stored inside the old file.
          </P>
          <H2>When PNG Is the Better Choice</H2>
          <P>
            JPG is best for photos. For a drawing, a chart or a screenshot with sharp lines and flat colors, PNG can look cleaner, because PNG keeps every pixel as it is. The converter can save a BMP as PNG too. Choose PNG under Convert To if the form accepts it and the picture must stay exact. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>JPG, PNG and WebP</Link> explains when to use each format.
          </P>
          <H2>If the File Is Still Too Large</H2>
          <P>
            Changing the format does not promise a size. If the JPG is still too big for a form or an email, open it in the <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> and lower the quality or the width. If the form shows a file type error for other files too, read our guide on <Link href="/blog/file-type-not-accepted-upload-fix" style={linkStyle}>fixing a file type that is not accepted</Link>.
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
