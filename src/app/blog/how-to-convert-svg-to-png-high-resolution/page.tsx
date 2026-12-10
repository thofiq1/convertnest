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

const post = getBlogPost("how-to-convert-svg-to-png-high-resolution")!;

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
  { q: "Why is my PNG blurry after converting from SVG?", a: "The PNG was saved with too few pixels and then shown at a bigger size. Convert again at a higher scale, such as 3x or 4x, or type a larger custom width." },
  { q: "Does the PNG keep a transparent background?", a: "Yes. PNG output keeps see-through areas. JPG cannot be see-through, so JPG output fills those areas with the background color you pick. The default is white." },
  { q: "What is the largest size I can make?", a: "The scale buttons go up to 4x. With a custom width you can go higher, but the tool limits each side of the picture to 8192 pixels." },
  { q: "Why does the text in my SVG look different in the PNG?", a: "The browser can only draw what is inside the SVG file. If the file uses a font or a picture stored somewhere else, it may be replaced or missing. Change text to outlines in your design app, then export the SVG again." },
  { q: "Is my SVG uploaded to a server?", a: "No. The conversion is done in your browser, so the file never leaves your device." },
];

export default function ConvertSvgToPngPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            An SVG file is a drawing made of shapes and lines, so it stays sharp at any size. But many websites, apps and print shops do not accept SVG. They ask for a PNG. A PNG is made of pixels, so you must choose its size when you convert. With too few pixels, the picture looks blurry. To do this for free, open the <Link href="/svg-to-png" style={linkStyle}>SVG to PNG</Link> tool, add your file, pick a scale or a width, and download. It works in your browser, so the file is not uploaded.
          </P>
          <H2>Step by Step</H2>
          <P>
            Drop your SVG on the page or click to choose it. You can add several files at once. The tool converts each file right away at 2x scale. Under the file name you see the file size before and after, and the size of the new picture in pixels. Press Download on one file, or use the big button at the bottom. With more than one file, that button saves all of them in one ZIP file.
          </P>
          <H2>Scale or Custom Width</H2>
          <P>
            There are two ways to set the size. The Scale buttons (1x, 2x, 3x, 4x) multiply the size written inside the SVG. For example, an SVG that is 100 x 50 at its own size becomes 400 x 200 pixels at 4x. The Custom Width box sets the exact width in pixels, and the height follows so the shape is not stretched. A custom width replaces the scale. Click a scale button to clear it. After you change a setting, press &quot;Re-convert with new settings&quot;. The files you already added do not change until you do.
          </P>
          <CtaBox toolSlug="svg-to-png" toolName="SVG to PNG" />
          <H2>How Big Should the PNG Be?</H2>
          <P>
            Think about where the picture will be shown. Then make the PNG at least two times that width. Many phone and laptop screens use two or more pixels for each point on the page, so a PNG made at the shown size can look soft. For example, a logo shown 300 pixels wide looks sharper from a 600 pixel PNG. For print, ask the print shop for the size in pixels and type that width. A bigger PNG is also a bigger file, so do not go far above what you need.
          </P>
          <H2>PNG or JPG, and the Background</H2>
          <P>
            PNG is the best choice for logos, icons and drawings. It keeps see-through areas, so the picture sits well on any background color. Choose JPG only when a site refuses PNG. JPG cannot be see-through, so a Background color box appears, and the tool fills empty areas with that color. Our guide on <Link href="/blog/how-to-convert-images-between-formats" style={linkStyle}>converting images between formats</Link> explains when each format fits.
          </P>
          <H2>If the Result Looks Wrong</H2>
          <P>
            The browser draws only what is inside the SVG file. If the SVG uses a font that is not in the file, the text may show in a different font. A picture that is only linked may be missing. To fix this, open the drawing in your design app, change text to outlines, put linked pictures inside the file, and export again. If you later need an exact width and height, the <Link href="/image-resizer" style={linkStyle}>Image Resizer</Link> can change the PNG. Our guide on <Link href="/blog/how-to-resize-image-to-exact-pixels" style={linkStyle}>resizing an image to exact pixels</Link> shows how.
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
