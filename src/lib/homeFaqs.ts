// Homepage FAQ. Used for the visible list (HomeContent) and the FAQPage
// structured data (app/page.tsx), so the two always match.
export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "Is FitTheFile free?",
    answer:
      "Yes. Every tool is free to use and you do not need an account. The site shows ads to cover its costs.",
  },
  {
    question: "Are my files uploaded to a server?",
    answer:
      "No. The tools run inside your browser, so your PDF or photo is processed on your own device and is not sent to us.",
  },
  {
    question: "How does compressing to a set size work?",
    answer:
      "You type the limit, for example 50KB or 100KB. For a photo, the tool tries different JPG quality levels and keeps the highest one that fits. If the quality would drop too far, it makes the picture a little smaller in pixels and tries again. A PDF is rebuilt from images of its pages in the same way, so the text in the result can no longer be selected or searched. If a file cannot get under the limit, the tool shows the smallest size it could reach.",
  },
  {
    question: "Which file formats can I use?",
    answer:
      "The image size tools take JPG, PNG and WebP photos and save the result as a JPG. HEIC photos from an iPhone need to go through the HEIC to JPG tool first. The PDF size tools take a PDF and give back a PDF. Other tools turn Word (DOCX) files, HTML and photos into PDFs, turn PDF pages into JPG or PNG images, and convert SVG files to PNG.",
  },
  {
    question: "Does it work on a phone?",
    answer:
      "Yes. The tools run in mobile browsers and there is nothing to install. Large files can be slow, because your phone does the work. Testing on iPhones and Safari has been limited so far, so if something fails there, please tell us through the contact page.",
  },
];
