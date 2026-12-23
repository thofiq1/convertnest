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

const post = getBlogPost("how-to-convert-screenshots-to-pdf")!;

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
  { q: "Can I put many screenshots into one PDF?", a: "Yes. Add all the screenshots and each one becomes one page of the same PDF, in the order shown on the page." },
  { q: "Will the text in my screenshots stay sharp?", a: "PNG screenshots go into the PDF as they are, with no extra compression. On A4 and US Letter pages a large screenshot is scaled down to fit the page, but the image data is not reduced." },
  { q: "Can I select or search the text in the PDF?", a: "No. Each page is a picture of your screen, so the words are part of the image. The tool does not read text from pictures." },
  { q: "Why is there white space around my screenshot?", a: "A4 and US Letter pages have a fixed shape, and a phone screenshot is taller and thinner. Choose Fit to Image and set the margin to 0 so each page matches its screenshot." },
  { q: "Are my screenshots uploaded to a server?", a: "No. The PDF is built in your browser, so your screenshots never leave your device. The tool is free, needs no signup and adds no watermark." },
];

export default function ScreenshotsToPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            A chat, a payment receipt or an order page often takes several screenshots to capture. Sending them as separate pictures is messy, and many forms and help desks accept only one file. The free <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> tool also takes PNG screenshots. Add them all, put them in order, and you get one PDF with one screenshot on each page.
          </P>
          <H2>Step by Step</H2>
          <P>
            Open the tool and drop your screenshots on the box, or tap it to choose them from your gallery. Small previews appear with the file name and pixel size of each one. Drag the previews into the order you want. Press the Convert button, then Download PDF. The PDF is named after the first screenshot in the list.
          </P>
          <H2>Getting the Order Right on a Phone</H2>
          <P>
            The first preview becomes page one. Dragging previews works with a mouse, but it may not work on every touch screen. If you cannot drag, press Clear All and add the screenshots one at a time in the order you want: tap the box for the first one, then the Add More button for each of the others. New files are always added to the end of the list. To take one out, tap the small cross on its preview.
          </P>
          <CtaBox toolSlug="jpg-to-pdf" toolName="JPG to PDF" />
          <H2>Pick the Right Page Size</H2>
          <P>
            The Page Size menu offers A4, US Letter and Fit to Image. Phone screenshots are tall and thin, so on A4 or US Letter they sit in the middle of the page with white space at the sides. A large screenshot is scaled down to fit inside the margins. For reading on a screen, Fit to Image usually looks better: each page takes the shape of its screenshot. Move the Margin slider to None if you want no white border. Choose A4 or US Letter if someone will print the file. With Auto orientation, a wide screenshot from a computer gets a landscape page.
          </P>
          <H2>Hide Private Details First</H2>
          <P>
            Screenshots often show more than you mean to share, such as the status bar, other chats or an account number. Cut those parts away with <Link href="/image-crop" style={linkStyle}>Image Crop</Link> before you build the PDF. Its Free setting lets you draw the crop box in any shape.
          </P>
          <H2>What the PDF Will and Will Not Do</H2>
          <P>
            Every page is a picture. You cannot select, copy or search the words, because the tool does not read text from images. PNG and JPG screenshots go into the PDF as they are. WebP files are saved as JPG first. HEIC files fail in most browsers, so convert them with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> before you start. Each image can be up to 50 MB.
          </P>
          <H2>If the PDF Is Too Large</H2>
          <P>
            The tool does not compress anything, so a long set of screenshots can make a heavy file. Run the result through <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link> if a form or email has a size limit. To add the screenshots to a PDF you already have, read our guide on <Link href="/blog/how-to-merge-pdf-and-jpg-into-one-pdf" style={linkStyle}>merging a PDF and photos into one PDF</Link>. The longer guide on <Link href="/blog/how-to-convert-jpg-to-pdf" style={linkStyle}>combining photos into one PDF</Link> explains the page settings in more detail. Nothing is uploaded: the work happens in your browser. The site is free and shows ads.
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
