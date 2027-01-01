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

const post = getBlogPost("how-to-convert-gif-to-jpg")!;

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
  { q: "Which frame of an animated GIF is saved?", a: "The tool saves one still picture from the GIF. There is no option to pick a frame. When we tested it in a Chromium browser on 1 January 2027, it saved the first frame." },
  { q: "Can I get every frame of a GIF as a separate picture?", a: "No. The Image Converter makes one picture from each GIF file. It does not split an animation into frames." },
  { q: "What happens to a transparent background?", a: "JPG cannot store transparency, so the tool fills see-through areas with white. PNG and WebP keep the transparent background." },
  { q: "Can I convert many GIF files at once?", a: "Yes. Add all of them together, choose the format, and click Re-convert with new settings. You can then download every picture in one ZIP file. Each image can be up to 50 MB." },
  { q: "Are my pictures uploaded to a server?", a: "No. The Image Converter works in your browser. Your pictures stay on your device." },
];

export default function ConvertGifToJpgPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A GIF file is often a short animation, but many GIF files are plain still pictures, such as old logos and icons. Some upload forms do not accept .gif files, and a printed page or a document cannot show an animation. The fix is to save the GIF as a JPG or PNG picture. The <Link href="/image-converter" style={linkStyle}>Image Converter</Link> does this in your browser. It is free, and your pictures are not uploaded.
          </P>
          <H2>What You Get from a GIF</H2>
          <P>
            The converter makes one still picture from each GIF file. If the GIF is animated, the movement is not kept. You get a single picture, and you cannot choose which moment of the animation is used. If the GIF is already a still picture, the result looks the same in a new format.
          </P>
          <H2>How to Convert GIF to JPG</H2>
          <P>
            Open the Image Converter and drop your .gif files on the box, or click the box to choose them. The tool starts with PNG as the output format, so the first result is a PNG. To get a JPG, choose JPEG under Convert To, then click the button named Re-convert with new settings. Each row now shows the size before and after, and the new ending .jpg. Click the arrow on a row to download that picture, or use the large button at the bottom to download all of them in one ZIP file.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>JPG or PNG: Which One to Pick</H2>
          <P>
            Pick JPG if the form asks for JPG or JPEG, or if the GIF shows a photo. Pick PNG for a logo, an icon, a drawing or a picture with text. PNG keeps every pixel as it is, so sharp edges and flat colors stay clean. JPG removes a little detail, and this can leave soft marks around lines and letters. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>JPG, PNG and WebP</Link> explains when to use each format.
          </P>
          <H2>Transparent Backgrounds</H2>
          <P>
            Many GIF logos have a see-through background. JPG cannot store transparency, so the tool fills those areas with white. If you need the background to stay see-through, choose PNG or WebP. Both keep it.
          </P>
          <H2>Set the JPG Quality</H2>
          <P>
            When JPEG is selected, a Quality slider appears. It starts at 92% and moves in steps of 5, from 10% to 100%. A lower number gives a smaller file with less detail. After you move the slider, click Re-convert with new settings again. PNG has no quality setting.
          </P>
          <H2>What Stays the Same</H2>
          <P>
            The picture keeps its width and height in pixels. Only the format changes. A small GIF gives a small picture, and converting it does not add detail. The new file may also be larger than the GIF. The tool shows both sizes on each row, so you can check before you download.
          </P>
          <H2>If the Form Still Refuses the File</H2>
          <P>
            If the new picture is too big for a form or an email, open it in the <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> and lower the quality or the width. If the form shows a file type error for other files too, read our guide on <Link href="/blog/file-type-not-accepted-upload-fix" style={linkStyle}>fixing a file type that is not accepted</Link>.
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
