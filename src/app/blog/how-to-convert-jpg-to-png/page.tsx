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

const post = getBlogPost("how-to-convert-jpg-to-png")!;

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
  { q: "Does converting JPG to PNG improve the quality?", a: "No. The PNG looks the same as the JPG. Detail that the JPG already removed does not come back. A PNG only stops the picture from losing more detail when you save it again." },
  { q: "Will the white background become transparent?", a: "No. A JPG has no transparent areas, so the PNG has none either. The white background stays white. You need to remove the background in a photo editor, or start from the original logo file." },
  { q: "Why is the PNG file bigger than the JPG?", a: "PNG stores every pixel exactly, and JPG removes some detail to save space. For a photo, the PNG is usually larger. The tool shows the size before and after, so you can check." },
  { q: "Can I convert many JPG files at once?", a: "Yes. Add all of them together. Each one is converted to PNG, and you can download every PNG in one ZIP file. Each image can be up to 50 MB." },
  { q: "Are my pictures uploaded to a server?", a: "No. The Image Converter works in your browser. Your pictures stay on your device." },
];

export default function ConvertJpgToPngPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            Some websites, design apps and print shops ask for a PNG file, but your picture is a JPG. You can change the format in a few seconds with the free <Link href="/image-converter" style={linkStyle}>Image Converter</Link>. It runs in your browser, and your pictures are not uploaded. This guide also explains what a PNG will not fix.
          </P>
          <H2>How to Convert JPG to PNG</H2>
          <P>
            Open the Image Converter and drop your .jpg files on the box, or click the box to choose them. The tool starts with PNG as the output format, so you do not need to change any setting. Each picture is converted right away. Each row shows the file size before and after, and the new ending .png. Click the arrow on a row to download that picture. If you added several files, the large button at the bottom downloads all of them in one ZIP file. Each image can be up to 50 MB.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>What Stays the Same</H2>
          <P>
            The PNG has the same width and height in pixels as the JPG. It also looks the same, because PNG stores every pixel exactly as it is. There is no quality setting for PNG, since PNG does not remove detail. One thing is not kept: EXIF data stored inside the JPG, such as the camera model and the GPS location.
          </P>
          <H2>A PNG Will Not Make the Background Transparent</H2>
          <P>
            Many people convert a JPG logo to PNG and hope the white background will disappear. It does not. A PNG file can store a transparent background, but a JPG never has one. So the white area stays white in the new file. To get a logo with a transparent background, remove the background in a photo editor, or ask for the original logo file. If the original is an SVG file, <Link href="/svg-to-png" style={linkStyle}>SVG to PNG</Link> turns it into a PNG and keeps the transparent background.
          </P>
          <H2>A PNG Will Not Bring Back Lost Detail</H2>
          <P>
            A JPG removes a little detail when it is saved. Converting to PNG does not bring that detail back. A blurry JPG becomes a blurry PNG. What the PNG does is stop more loss. If you plan to edit a picture and save it several times, a PNG copy keeps it from getting worse with each save.
          </P>
          <H2>The PNG Is Usually Larger</H2>
          <P>
            For a photo, the PNG is usually larger than the JPG. Look at the two sizes on each row before you download. If an upload form has a size limit, a PNG photo may not fit. In that case, check if the form also accepts JPG. If it does, keep the JPG and make it smaller with the <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link>.
          </P>
          <H2>When PNG Is the Right Choice</H2>
          <P>
            Choose PNG when a website or app accepts only PNG, or when you will keep editing the picture. Keep JPG for photos you send or upload, because the files are smaller. To go the other way, read our guide on <Link href="/blog/how-to-convert-png-to-jpg" style={linkStyle}>converting PNG to JPG</Link>. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>JPG, PNG and WebP</Link> explains when to use each format.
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
