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

const post = getBlogPost("opt-i-765-photo-document-upload-size")!;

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
  { q: "What is the file size limit for I-765 uploads?", a: "USCIS's tips for filing online say files must not be larger than 6MB. We re-checked that page in December 2026." },
  { q: "Which file types does USCIS accept for online evidence?", a: "PDF, JPG, JPEG, TIF and TIFF, according to USCIS's tips for filing forms online." },
  { q: "Do I still upload a photo with the online I-765?", a: "We could not confirm this from USCIS in December 2026. USCIS announced on 12 December 2025 that self-submitted photos will no longer be accepted. Follow the current Form I-765 instructions and what the online form asks you for." },
  { q: "How many pixels is a 2 \u00d7 2 inch photo?", a: "The size is given in inches, not pixels. 600 \u00d7 600 pixels is a common choice for a 2 \u00d7 2 inch photo and is what our tool makes by default. That number is our choice, not a USCIS rule." },
  { q: "Are my documents uploaded to FitTheFile?", a: "No. The tools run in your browser, so your photo and documents never leave your device." },
];

export default function OptI765UploadPost() {
  return (
    <ArticleWrapper>
      <Breadcrumb postTitle={post.title} />
      <article>
        <ArticleHeader title={post.title} date={post.date} readTime={post.readTime} />
        <ArticleBody>
          <P>
            If you file Form I-765 online for OPT or the STEM OPT extension, every file you attach has to be an accepted type and no larger than USCIS's size limit. The photo rule changed in December 2025, so read the photo section before you prepare one. This guide lists what USCIS has published and shows how to fix a file that doesn't fit, using the free <Link href="/uscis-i-765-opt-photo-document-resizer" style={linkStyle}>OPT / I-765 photo and file tool</Link>. It is general information. For what to submit, follow the current Form I-765 instructions and ask your school's DSO.
          </P>
          <H2>The Published Upload Rules</H2>
          <P>
            USCIS's <a href="https://www.uscis.gov/file-online/tips-for-filing-forms-online" style={linkStyle} rel="noopener noreferrer" target="_blank">Tips for Filing Forms Online</a> page says: "Files must not be larger than 6MB in size, and must be in one of these formats: PDF, JPG, JPEG, TIF or TIFF." It also says documents in a foreign language need an English translation uploaded with the original. A <a href="https://www.uscis.gov/sites/default/files/document/outreach-engagements/USCIS_Online_Filing_Webinar_Form_I-765_Application_for_Employment_Authorization_for_F-1_Students_Seeking_OPT.pdf" style={linkStyle} rel="noopener noreferrer" target="_blank">USCIS webinar</a> on filing the I-765 for OPT adds that file names should use English letters, numbers, spaces, periods, hyphens, underscores and parentheses. We checked both in December 2026.
          </P>
          <H2>The Photo Rule Changed in December 2025</H2>
          <P>
            On 12 December 2025 USCIS published an alert called <a href="https://www.uscis.gov/newsroom/alerts/new-photo-policy-helps-prevent-immigration-fraud-through-enhanced-identity-verification" style={linkStyle} rel="noopener noreferrer" target="_blank">New Photo Policy Helps Prevent Immigration Fraud Through Enhanced Identity Verification</a>. It says "self-submitted photos will no longer be accepted" and that only photos taken by USCIS or other authorized entities will be used. USCIS may schedule a biometrics appointment and take your photo there.
          </P>
          <P>
            What we could not confirm: when we checked in December 2026, we were not able to read the current Form I-765 instructions on uscis.gov, so we cannot tell you whether the online form still asks for a photo upload. University international offices reported in early 2026 that the instructions still asked for photos at that time. That may have changed. Open the <a href="https://www.uscis.gov/i-765" style={linkStyle} rel="noopener noreferrer" target="_blank">Form I-765 page</a>, read the current instructions, and do what the online form asks.
          </P>
          <H2>If You Are Asked for a Photo</H2>
          <P>
            A passport-style photo follows the Department of State's specifications: 2 × 2 inches (51 × 51 mm) on a white or off-white background. The size is in inches, not pixels. Our <Link href="/uscis-i-765-opt-photo-document-resizer" style={linkStyle}>I-765 photo tool</Link> crops your picture to a centred square at 600 × 600 or 1200 × 1200 pixels and saves a JPEG far below 6MB. Those pixel sizes are our choice for a 2 × 2 inch photo, not a USCIS requirement. Leave some space around your head in the original, because the square crop removes the sides of a tall photo.
          </P>
          <CtaBox toolSlug="uscis-i-765-opt-photo-document-resizer" toolName="OPT / I-765 Photo and File Tool" />
          <H2>Getting Documents Under 6MB</H2>
          <P>
            Phone scans of an I-20, passport page or earlier EAD are often larger than 6MB, especially as multi-page PDFs. <Link href="/compress-pdf" style={linkStyle}>Compress PDF</Link> makes a PDF smaller, and <Link href="/image-compressor" style={linkStyle}>Image Compressor</Link> does the same for a JPG. If the two sides of a card are separate photos, <Link href="/jpg-to-pdf" style={linkStyle}>JPG to PDF</Link> puts them in one file, and <Link href="/merge-pdf" style={linkStyle}>Merge PDF</Link> joins separate PDFs. iPhone HEIC photos are not an accepted type, so convert them with <Link href="/heic-to-jpg" style={linkStyle}>HEIC to JPG</Link> first.
          </P>
          <H2>Before You Upload</H2>
          <P>
            Open each file and make sure every word is readable after compression; a small file is no use if the officer can't read it. If a PDF has a password, make an unlocked copy with <Link href="/pdf-unlock" style={linkStyle}>PDF Unlock</Link> using the password you know. Rename files so they use only the plain characters listed above. Which documents your category needs is decided by the form instructions and your DSO, not by this guide.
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
