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

const post = getBlogPost("how-to-convert-png-to-jpg")!;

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
  { q: "Will the JPG be smaller than the PNG?", a: "For a photo, usually yes. For a screenshot with text and flat colors, not always. The tool shows the size before and after for each picture, so you can check before you download." },
  { q: "What happens to a transparent background?", a: "JPG cannot store transparency. The tool fills the transparent areas with white. If you need the transparent background, keep the PNG." },
  { q: "Can I convert many PNG files at once?", a: "Yes. Add all of them together, choose JPEG, and click Re-convert with new settings. You can then download every JPG in one ZIP file. Each image can be up to 50 MB." },
  { q: "Does converting PNG to JPG lower the quality?", a: "A little. JPG removes some detail to make the file smaller. The Quality slider starts at 92%. If small text looks soft, move the slider higher and convert again." },
  { q: "Are my pictures uploaded to a server?", a: "No. The Image Converter works in your browser. Your pictures stay on your device." },
];

export default function ConvertPngToJpgPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Screenshots are often saved as PNG files. Then an upload form asks for a JPG, or the PNG is too big to send. The fix is to change the format. The <Link href="/image-converter" style={linkStyle}>Image Converter</Link> does this in your browser. It is free, and your pictures are not uploaded.
          </P>
          <H2>PNG and JPG: The Short Difference</H2>
          <P>
            A PNG file keeps every pixel exactly as it is. It can also store a transparent background. This is good for logos and for screenshots with small text. A JPG file removes a little detail to make the file smaller. This works well for photos, and almost every form and program accepts JPG. So a JPG is the safe choice when a form refuses your PNG, or when a photo saved as PNG is too large.
          </P>
          <H2>How to Convert PNG to JPG</H2>
          <P>
            Open the Image Converter and drop your .png files on the box, or click the box to choose them. The tool starts with PNG as the output format, so the first result is still a PNG. To get a JPG, choose JPEG under Convert To, then click the button named Re-convert with new settings. Each row now shows the size before and after, and the new ending .jpg. Click the arrow on a row to download that picture. If you added several files, the large button at the bottom downloads all of them in one ZIP file.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>Choose the Quality</H2>
          <P>
            When JPEG is selected, a Quality slider appears. It starts at 92% and moves in steps of 5, from 10% to 100%. A lower number gives a smaller file with less detail. If you move the slider, click Re-convert with new settings again, because the pictures do not change until you do. For screenshots with small text, keep the quality high so the letters stay clear.
          </P>
          <H2>What Changes in the JPG</H2>
          <P>
            The picture keeps its width and height in pixels. Only the format changes. JPG cannot store a transparent background, so the tool fills transparent areas with white. If your logo needs a transparent background, keep the PNG. The new file also does not keep extra data that was stored inside the old file, such as EXIF data.
          </P>
          <H2>Is the JPG Always Smaller?</H2>
          <P>
            No. A photo saved as PNG usually becomes much smaller as a JPG. A screenshot with flat colors and text can stay about the same, or even grow. Look at the two sizes on each row before you download. If the JPG is larger and the form accepts PNG, keep the PNG. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>JPG, PNG and WebP</Link> explains when to use each format.
          </P>
          <H2>If the File Must Be Under a Size Limit</H2>
          <P>
            Some forms set a limit such as 200 KB. Changing the format does not promise a size. For that, use a size tool such as <Link href="/compress-image-to-200kb" style={linkStyle}>Compress Image to 200KB</Link>. These tools accept a PNG file directly and give you a JPG under the limit, so you can skip the converter. If the form shows a file type error for other files too, read our guide on <Link href="/blog/file-type-not-accepted-upload-fix" style={linkStyle}>fixing a file type that is not accepted</Link>.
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
