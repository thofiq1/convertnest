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

const post = getBlogPost("how-to-convert-heic-to-pdf")!;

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
  { q: "Can I add a HEIC photo straight to the JPG to PDF tool?", a: "It is safer not to. Most browsers cannot open HEIC, so the tool shows an error that names the file and makes no PDF. Convert the photo with HEIC to JPG first, then add the JPG." },
  { q: "Can I put several HEIC photos into one PDF?", a: "Yes. Convert all of them to JPG at once, then add all the JPG files to JPG to PDF. Each photo becomes one page, in the order you set." },
  { q: "Should I convert to JPG or PNG before making the PDF?", a: "JPG is the better choice for photos. The files are much smaller, so the PDF is smaller too. JPG to PDF does not compress the pictures you add." },
  { q: "Does the PDF keep the date and location of my photo?", a: "No. The HEIC to JPG tool copies the picture only. EXIF data such as the date taken and the GPS location is not kept, so it is not in the PDF either." },
  { q: "Are my photos uploaded to a server?", a: "No. Both tools work in your browser. Your photos and the PDF stay on your device." },
];

export default function ConvertHeicToPdfPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            An iPhone usually saves photos as HEIC files. Many upload forms want a PDF and refuse a HEIC photo of a receipt, an ID card or a signed page. The fix takes two short steps. First, change the photo to JPG with the <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> tool. Then put the JPG into a PDF with the <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> tool. Both tools are free and work in your browser, so your photos are not uploaded.
          </P>
          <H2>Step 1: Change the HEIC Photo to JPG</H2>
          <P>
            Open HEIC to JPG and drop your .heic or .heif files on the box, or click the box to choose them. You can add many photos at once, each up to 50 MB. The tool converts them as soon as you add them, to JPG at 90% quality. You can leave this setting as it is. Download the photos one by one, or download all of them together as a ZIP file. If you take the ZIP file, open it first so that you have the separate JPG files.
          </P>
          <CtaBox toolSlug="heic-to-jpg" toolName="HEIC to JPG" />
          <H2>Step 2: Put the JPG into a PDF</H2>
          <P>
            Open JPG to PDF and add the JPG files you just saved. Each photo becomes one page. If you have several photos, drag the small previews into the right order. Then choose a page size. A4 and US Letter give a normal paper page, and a large photo is made smaller to fit inside the margins. Fit to Image makes each page the same size as its photo. Press the Convert button, then press Download PDF. The PDF takes its name from the first photo.
          </P>
          <H2>Why You Need Two Steps</H2>
          <P>
            HEIC is a newer format, and most browsers cannot open it. The file picker in JPG to PDF shows every image type, so it lets you pick a HEIC photo. But when you press Convert, the tool shows an error with the name of that file, and no PDF is made. If your browser cannot read HEIC, the HEIC to JPG tool loads a decoder into the page, so it works anyway. To learn more about the two formats, read our guide on <Link href="/blog/heic-vs-jpg-difference-how-to-convert" style={linkStyle}>HEIC vs JPG</Link>.
          </P>
          <H2>Tips for a Good Result</H2>
          <P>
            Choose JPG, not PNG, in the first step. A PNG made from a photo is usually much larger, and it makes the PDF large too. Fit to Image with a margin of 0 gives a page with no white border. If someone will print the PDF, A4 or US Letter is the better choice. The JPG has no EXIF data, so the date and the place of the photo are not in the PDF. Our guide on <Link href="/blog/how-to-convert-jpg-to-pdf" style={linkStyle}>combining photos into one PDF</Link> explains the page settings.
          </P>
          <H2>If the PDF Is Too Big for the Form</H2>
          <P>
            JPG to PDF does not compress your photos. A few phone photos can make a large PDF, and many forms have a size limit. Make the file smaller with the <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link> tool. If the form gives an exact limit, read our guide on <Link href="/blog/how-to-compress-pdf-to-200kb" style={linkStyle}>compressing a PDF to 200KB</Link>.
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
