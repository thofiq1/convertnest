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

const post = getBlogPost("how-to-convert-webp-to-jpg")!;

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
  { q: "Why did my picture save as a WebP file?", a: "Many websites send pictures to your browser in the WebP format because the files are small. When you save the picture, you get the file the site sent, so it ends in .webp." },
  { q: "Can I convert many WebP files at once?", a: "Yes. Add all of them together, choose JPEG, and click Re-convert with new settings. You can then download every JPG in one ZIP file. Each image can be up to 50 MB." },
  { q: "What happens to a transparent background?", a: "JPG cannot store transparency. The tool fills the transparent areas with white. If you need to keep the transparent background, convert to PNG instead." },
  { q: "Can I convert an animated WebP to JPG?", a: "You get one still picture, not the animation. A JPG file cannot hold an animation." },
  { q: "Are my images uploaded to a server?", a: "No. The Image Converter works in your browser. Your pictures stay on your device." },
];

export default function ConvertWebpToJpgPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            You save a picture from a website, and the file ends in .webp. Then an upload form refuses it, or an older program cannot open it. A JPG file works almost everywhere, so the fix is to change the format. The <Link href="/image-converter" style={linkStyle}>Image Converter</Link> does this in your browser. It is free, it can convert many files at once, and your pictures are not uploaded.
          </P>
          <H2>Why Pictures Save as WebP</H2>
          <P>
            WebP is a newer image format made for websites. The files are small, so pages load faster. Many sites now send their pictures as WebP, and your browser saves the file as it arrives. Current browsers can show WebP without any problem. The trouble starts later, when a form, an email program or an older photo editor only accepts JPG or PNG.
          </P>
          <H2>How to Convert WebP to JPG</H2>
          <P>
            Open the Image Converter and drop your .webp files on the box, or click the box to choose them. The tool converts them right away, but the first result is a PNG. To get a JPG, choose JPEG under Convert To, then click the button named Re-convert with new settings. Each row now shows the size before and after, and the new ending .jpg. Click the arrow on a row to download that picture. If you added several files, the large button at the bottom downloads all of them in one ZIP file.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>Choose the Quality</H2>
          <P>
            When JPEG is selected, a Quality slider appears. It starts at 92%, and this is a good choice for most pictures. A lower number gives a smaller file with less detail. A higher number gives a larger file. If you move the slider, click Re-convert with new settings again, because the pictures do not change until you do. The picture keeps its width and height in pixels. Only the format changes.
          </P>
          <H2>What Changes in the JPG</H2>
          <P>
            JPG cannot store a transparent background. If your WebP has transparent areas, the tool fills them with white. To keep them, choose PNG instead of JPEG. An animated WebP becomes one still picture. The new file does not keep EXIF data such as the camera model or the GPS location. The JPG can also be larger than the WebP, because WebP usually packs the same picture into fewer bytes. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>JPG, PNG and WebP</Link> explains when to use each format.
          </P>
          <H2>If the Form Still Refuses the File</H2>
          <P>
            Some forms check the file size as well as the file type. If the JPG is too big, use a size tool such as <Link href="/compress-image-to-200kb" style={linkStyle}>Compress Image to 200KB</Link>. These tools also accept a WebP file directly and give you a JPG under the limit, so you can skip the converter when you only have one picture. If the form shows a file type error for other files too, read our guide on <Link href="/blog/file-type-not-accepted-upload-fix" style={linkStyle}>fixing a file type that is not accepted</Link>.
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
