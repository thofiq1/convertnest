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

const post = getBlogPost("file-type-not-accepted-upload-fix")!;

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
  { q: "Why does a form reject my iPhone photo?", a: "iPhones save photos as HEIC by default, and most forms only accept JPG or PNG. Convert the photo with HEIC to JPG and upload the JPG." },
  { q: "Is JPG the same as JPEG?", a: "Yes. They are two names for the same format. If a form insists on one spelling, renaming the file extension from .jpeg to .jpg, or the other way round, is safe." },
  { q: "Can I just rename a file to change its type?", a: "No, apart from .jpg and .jpeg. Renaming photo.png to photo.pdf does not make it a PDF, and the form will usually reject it or fail to open it. Convert the file instead." },
  { q: "The form wants a PDF but I only have photos. What do I do?", a: "Use JPG to PDF. It puts one or more images into a single PDF, one image per page." },
  { q: "Are my files uploaded to FitTheFile?", a: "No. The converters run in your browser, so your files never leave your device." },
];

export default function FileTypeNotAcceptedPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            An upload form that says “file type not accepted” or “invalid format” is telling you the file is in a format it doesn't take, even if the content is right. The fix is to convert the file to a type the form lists. This guide covers the common cases, with a free tool for each. All of them run in your browser, so nothing is uploaded to us.
          </P>
          <H2>First, Check What the Form Accepts</H2>
          <P>
            Look next to the upload button for a line such as “JPG, PNG or PDF”. Then check your own file's extension, the letters after the last dot in its name. On a phone you may need to open the file's details to see it. If your extension isn't on the form's list, pick the matching case below.
          </P>
          <H2>Photo Rejected: HEIC, WebP or PNG</H2>
          <P>
            iPhones save photos as HEIC, which most forms don't accept. <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> turns them into JPGs. Images saved from websites are often WebP; <Link href="/image-converter" style={linkStyle}>Image Converter</Link> changes between JPG, PNG, WebP and BMP. If a form wants JPG and you have a PNG with a see-through background, the converter fills the background with white, because JPG has no transparency.
          </P>
          <H2>Form Wants a PDF, You Have Photos</H2>
          <P>
            <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> puts one or more images into a single PDF, one per page, which is also the easy way to send the front and back of an ID as one file. If you have several PDFs and the form has one upload slot, join them with <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link>.
          </P>
          <CtaBox toolSlug="image-converter" toolName="Image Converter" />
          <H2>Form Wants an Image, You Have a PDF</H2>
          <P>
            <Link href="/pdf-to-jpg" style={linkStyle}>PDF to JPG</Link> saves the pages of a PDF as JPG images. Pick only the page the form needs if the PDF has several.
          </P>
          <H2>Word Documents and Other Files</H2>
          <P>
            For a resume or letter in Word, <Link href="/word-to-pdf" style={linkStyle}>Word to PDF</Link> converts .docx files. It can't read the older .doc format; open a .doc in your word processor and save it as .docx or PDF first. Layout can shift slightly in conversion, so read the PDF before you send it. A logo or drawing in SVG can be turned into a PNG with <Link href="/svg-to-png" style={linkStyle}>SVG to PNG</Link>.
          </P>
          <H2>Right Type, Still Rejected</H2>
          <P>
            If the type is correct, the usual causes are size and file name. Size limits are covered in our guide to <Link href="/blog/file-size-too-large-upload-fix" style={linkStyle}>fixing “file size too large”</Link>. Some forms also reject names with unusual characters, so rename the file using plain letters, numbers and hyphens. A password-protected PDF can fail too; make an unlocked copy with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link>. If none of that helps, the problem may be on the form's side, and its help page or support contact is the place to ask.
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
