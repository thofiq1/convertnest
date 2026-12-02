"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { validateFileSize, isDuplicateFile } from "@/utils/fileValidation";
import { isHeicFile, isImageFile, unsupportedFileMessage, decodeErrorMessage, HEIC_HINT, sniffImageType, jpegOrientation } from "@/lib/imageOutput";
import { looksTruncated } from "@/lib/exactSize";

interface ImageEntry {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

export default function JPGtoPDF() {
  const [images, setImages] = useState<ImageEntry[]>([]);
  const [pageSize, setPageSize] = useState<"a4" | "letter" | "fit">("a4");
  const [orientation, setOrientation] = useState<"portrait" | "landscape" | "auto">("auto");
  const [margin, setMargin] = useState(20);
  const [processing, setProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const [sizeWarnings, setSizeWarnings] = useState<string[]>([]);
  const [error, setError] = useState<{ message: string; heic: boolean } | null>(null);

  // Cleanup URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => { if (img.previewUrl) URL.revokeObjectURL(img.previewUrl); });
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Warn before leaving page with active work
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (images.length > 0 || processing) { e.preventDefault(); }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [images, processing]);

  const loadImage = (file: File): Promise<ImageEntry> => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => resolve({ file, previewUrl: url, width: img.width, height: img.height });
      img.onerror = () => resolve({ file, previewUrl: url, width: 0, height: 0 });
      img.src = url;
    });
  };

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files) return;
    const all = Array.from(files);
    const imgFiles = all.filter(isImageFile);
    setResultUrl(null);
    setError(null);

    const warnings: string[] = all.filter((f) => !isImageFile(f)).map((f) => unsupportedFileMessage(f));
    const accepted: File[] = [];
    for (const f of imgFiles) {
      const sizeCheck = validateFileSize(f, "image");
      if (!sizeCheck.valid) {
        warnings.push(`${f.name}: ${sizeCheck.error}`);
        continue;
      }
      if (sizeCheck.warning) warnings.push(`${f.name}: ${sizeCheck.warning}`);
      accepted.push(f);
    }

    const existingFiles = images.map((img) => img.file);
    const unique = accepted.filter((f) => !isDuplicateFile(f, existingFiles));
    if (unique.length < accepted.length) {
      warnings.push(`${accepted.length - unique.length} duplicate file(s) skipped.`);
    }
    setSizeWarnings(warnings);

    const newEntries = await Promise.all(unique.map(loadImage));
    setImages((prev) => [...prev, ...newEntries]);
  }, [images]);

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setResultUrl(null);
    setError(null);
  };

  const handleDragStart = (index: number) => setDragIndex(index);
  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index) setDragOverIndex(index);
  };
  const handleDrop = (index: number) => {
    if (dragIndex !== null && dragIndex !== index) {
      setImages((prev) => {
        const updated = [...prev];
        const [moved] = updated.splice(dragIndex, 1);
        updated.splice(index, 0, moved);
        return updated;
      });
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };
  const handleDragEnd = () => { setDragIndex(null); setDragOverIndex(null); };

  const convert = async () => {
    if (images.length === 0) return;
    setProcessing(true);
    setResultUrl(null);
    setError(null);
    let current: File | null = null;
    try {
      const { PDFDocument } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.create();

      const pageSizes: Record<string, [number, number]> = {
        a4: [595.28, 841.89],
        letter: [612, 792],
      };

      for (const entry of images) {
        current = entry.file;
        const imgBytes = new Uint8Array(await entry.file.arrayBuffer());
        let pdfImage;
        // Go by the real bytes, not the extension, so a JPEG named .png still works.
        const kind = sniffImageType(imgBytes);
        const truncated = await looksTruncated(entry.file);
        if (kind === "png" && !truncated) {
          pdfImage = await pdfDoc.embedPng(imgBytes);
        } else {
          // Everything except a plain upright JPEG goes through a canvas. The browser
          // applies the photo's EXIF rotation there; PDF viewers ignore EXIF, so
          // embedding a rotated phone photo directly would come out sideways.
          if (kind !== "jpeg" || truncated || jpegOrientation(imgBytes) !== 1) {
            const canvas = document.createElement("canvas");
            const img = new Image();
            await new Promise<void>((resolve, reject) => {
              img.onload = () => resolve();
              img.onerror = () => reject(new Error(decodeErrorMessage(entry.file)));
              img.src = entry.previewUrl;
            });
            if (img.width * img.height > 100_000_000) {
              throw new Error(`${entry.file.name} is too large (over 100 megapixels). Please resize it first.`);
            }
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("Canvas not supported by your browser");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            const blob = await new Promise<Blob>((resolve, reject) =>
              canvas.toBlob((b) => {
                if (!b) { reject(new Error("Failed to convert image")); return; }
                resolve(b);
              }, "image/jpeg", 0.92)
            );
            const jpegBytes = new Uint8Array(await blob.arrayBuffer());
            pdfImage = await pdfDoc.embedJpg(jpegBytes);
            canvas.width = 0;
            canvas.height = 0;
          } else {
            pdfImage = await pdfDoc.embedJpg(imgBytes);
          }
        }

        const imgWidth = pdfImage.width;
        const imgHeight = pdfImage.height;
        const isLandscapeImg = imgWidth > imgHeight;

        let pageWidth: number, pageHeight: number;

        if (pageSize === "fit") {
          pageWidth = imgWidth + margin * 2;
          pageHeight = imgHeight + margin * 2;
        } else {
          [pageWidth, pageHeight] = pageSizes[pageSize];
          if (orientation === "landscape" || (orientation === "auto" && isLandscapeImg)) {
            [pageWidth, pageHeight] = [pageHeight, pageWidth];
          }
        }

        const page = pdfDoc.addPage([pageWidth, pageHeight]);
        const drawableW = pageWidth - margin * 2;
        const drawableH = pageHeight - margin * 2;
        const scaleX = drawableW / imgWidth;
        const scaleY = drawableH / imgHeight;
        const s = Math.min(scaleX, scaleY, 1);
        const finalW = imgWidth * s;
        const finalH = imgHeight * s;
        const x = margin + (drawableW - finalW) / 2;
        const y = margin + (drawableH - finalH) / 2;

        page.drawImage(pdfImage, { x, y, width: finalW, height: finalH });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as BlobPart], { type: "application/pdf" });
      setResultUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error("Conversion error:", err);
      if (err instanceof Error && err.message.includes("megapixels")) {
        setError({ message: err.message, heic: false });
      } else if (current && isHeicFile(current)) {
        setError({ message: `${current.name}: ${HEIC_HINT}.`, heic: true });
      } else if (current) {
        setError({ message: `Couldn't add ${current.name} to the PDF — it may be damaged or in a format your browser can't read. Remove it and try again.`, heic: false });
      } else {
        setError({ message: "Error creating PDF. Please try again.", heic: false });
      }
    } finally {
      setProcessing(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <ErrorBoundary>
    <ToolLayout
      slug="jpg-to-pdf"
      title="JPG to PDF Converter (Image to PDF)"
      description="Turn JPG, PNG or WebP images into one PDF, one image per page. Set the page size, orientation and margin. Free, no signup, nothing uploaded."
      related={["pdf-to-jpg", "merge-pdf", "compress-pdf"]}
      faqs={[
        { question: "Can I put several images into one PDF?", answer: "Yes. Add all the images, drag them into order, and each image becomes one page of the PDF, from first to last." },
        { question: "Which page sizes can I choose?", answer: "A4, US Letter, or Fit to Image, which makes each page the size of its image. You can also set the orientation and a margin from 0 to 72 points (72 points is one inch)." },
        { question: "Why is my image small in the middle of the page?", answer: "On A4 and US Letter pages the tool shrinks a large image to fit, but it never enlarges a small one, because enlarging makes pictures blurry. Choose Fit to Image to make the page match the picture instead." },
        { question: "Which image formats work?", answer: "JPG, PNG, WebP, BMP and GIF work in current browsers. The file picker shows every image type, but HEIC photos from an iPhone and TIFF files fail in most browsers. Convert HEIC with the HEIC to JPG tool first." },
        { question: "Is it free, and are my images uploaded?", answer: "The PDF is built inside your browser and your images never leave your device. The tool is free with no signup and adds no watermark. The site is paid for by ads. Each image can be up to 50 MB." },
      ]}
    >
      {sizeWarnings.length > 0 && (
        <div style={{
          padding: "0.75rem 1rem", marginBottom: "1rem",
          background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.3)",
          borderRadius: "0.5rem", fontSize: "0.85rem", color: "#b45309",
        }}>
          {sizeWarnings.map((w, i) => <div key={i}>⚠ {w}</div>)}
        </div>
      )}
      <div data-dropzone="true"
        onDragOver={(e) => { e.preventDefault(); if (dragIndex === null) setDragOver(true); }}
        onDragLeave={() => { if (dragIndex === null) setDragOver(false); }}
        onDrop={(e) => { e.preventDefault(); if (dragIndex === null) { setDragOver(false); handleFiles(e.dataTransfer.files); } }}
        onClick={() => {
          const input = document.createElement("input");
          input.type = "file"; input.accept = "image/*"; input.multiple = true;
          input.onchange = () => handleFiles(input.files); input.click();
        }}
        style={{
          border: `2px dashed ${dragOver ? "var(--primary)" : "var(--card-border)"}`,
          borderRadius: "1rem", padding: "3rem 2rem", textAlign: "center",
          cursor: "pointer", background: dragOver ? "rgba(37,99,235,0.04)" : "var(--card-bg)", transition: "all 0.2s",
        }}
      >
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📸</div>
        <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>Drop images here or click to browse</p>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>Supports JPG, PNG, WebP, BMP</p>
      </div>

      {images.length > 0 && (
        <div style={{ marginTop: "1.5rem" }}>
          {/* Settings */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.75rem", marginBottom: "1rem",
            padding: "1rem", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "0.5rem",
          }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Page Size</label>
              <select value={pageSize} onChange={(e) => { setPageSize(e.target.value as "a4" | "letter" | "fit"); setResultUrl(null); }}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid var(--card-border)", background: "var(--card-bg)", fontSize: "0.85rem" }}>
                <option value="a4">A4</option>
                <option value="letter">US Letter</option>
                <option value="fit">Fit to Image</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Orientation</label>
              <select value={orientation} onChange={(e) => { setOrientation(e.target.value as "portrait" | "landscape" | "auto"); setResultUrl(null); }}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid var(--card-border)", background: "var(--card-bg)", fontSize: "0.85rem" }}
                disabled={pageSize === "fit"}>
                <option value="auto">Auto</option>
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>
                Margin: {margin}pt
              </label>
              <input type="range" min="0" max="72" step="4" value={margin}
                onChange={(e) => { setMargin(parseInt(e.target.value)); setResultUrl(null); }}
                style={{ width: "100%" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--muted)" }}>
                <span>None</span><span>1 inch</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
              {images.length} image{images.length !== 1 ? "s" : ""} · Drag to reorder
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const input = document.createElement("input");
                  input.type = "file"; input.accept = "image/*"; input.multiple = true;
                  input.onchange = () => handleFiles(input.files); input.click();
                }}
                className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}>
                + Add More
              </button>
              <button
                onClick={() => {
                  images.forEach((img) => { if (img.previewUrl) URL.revokeObjectURL(img.previewUrl); });
                  if (resultUrl) URL.revokeObjectURL(resultUrl);
                  setImages([]);
                  setResultUrl(null);
                }}
                className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem", color: "#ef4444" }}>
                Clear All
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: "0.75rem", marginBottom: "1rem" }}>
            {images.map((entry, i) => (
              <div key={i} draggable
                onDragStart={() => handleDragStart(i)}
                onDragOver={(e) => handleDragOver(e, i)}
                onDrop={() => handleDrop(i)}
                onDragEnd={handleDragEnd}
                style={{
                  borderRadius: "0.5rem", overflow: "hidden",
                  border: dragOverIndex === i ? "2px dashed var(--primary)" : "1px solid var(--card-border)",
                  background: "var(--card-bg)", cursor: "grab",
                  opacity: dragIndex === i ? 0.5 : 1, transition: "all 0.15s", position: "relative",
                }}>
                <button onClick={(e) => { e.stopPropagation(); removeImage(i); }}
                  style={{
                    position: "absolute", top: "2px", right: "2px", width: "20px", height: "20px",
                    background: "rgba(0,0,0,0.5)", color: "#fff", border: "none", borderRadius: "50%",
                    cursor: "pointer", fontSize: "0.65rem", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1,
                  }}>✕</button>
                <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f8f8" }}>
                  <img src={entry.previewUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "0.3rem", textAlign: "center" }}>
                  <div style={{ fontSize: "0.65rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {entry.file.name}
                  </div>
                  <div style={{ fontSize: "0.6rem", color: "var(--muted)" }}>
                    {entry.width}×{entry.height} · {formatSize(entry.file.size)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={convert} disabled={processing} className="btn-primary"
            style={{ width: "100%", padding: "0.85rem", fontSize: "1rem", fontWeight: 700 }}>
            {processing ? "Creating PDF..." : `Convert ${images.length} Image${images.length !== 1 ? "s" : ""} to PDF`}
          </button>
          {error && (
            <div role="alert" style={{
              marginTop: "0.75rem", padding: "0.75rem 1rem",
              background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: "0.5rem", fontSize: "0.85rem", color: "#ef4444",
            }}>
              {error.message}
              {error.heic && <> <a href="/heic-to-jpg" style={{ color: "var(--primary)" }}>Open HEIC to JPG</a></>}
            </div>
          )}
        </div>
      )}

      {resultUrl && (
        <div style={{ marginTop: "1.5rem", padding: "1.5rem", textAlign: "center", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "0.75rem" }}>
          <p style={{ fontWeight: 600, marginBottom: "1rem", color: "#22c55e", fontSize: "1.1rem" }}>✓ PDF created successfully!</p>
          <a href={resultUrl} download={images.length > 0 ? images[0].file.name.replace(/\.[^.]+$/, "") + ".pdf" : "images.pdf"}
            className="btn-primary"
            style={{ padding: "0.75rem 2rem", fontSize: "1rem", textDecoration: "none", display: "inline-block" }}>
            Download PDF
          </a>
        </div>
      )}

      <section style={{ marginTop: "3rem", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          How to convert JPG images to a PDF
        </h2>
        <ol style={{ paddingLeft: "1.25rem", listStyle: "decimal" }}>
          <li style={{ marginBottom: "0.35rem" }}>Drop your images on the box above, or click it to browse. The images open in your browser and are not uploaded.</li>
          <li style={{ marginBottom: "0.35rem" }}>Drag the small previews into the order you want. Each image becomes one page.</li>
          <li style={{ marginBottom: "0.35rem" }}>Choose the page size (A4, US Letter or Fit to Image), the orientation and the margin.</li>
          <li style={{ marginBottom: "0.35rem" }}>Click Convert, then Download PDF. The file is named after the first image.</li>
        </ol>

        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          Good to know
        </h2>
        <p>On A4 and US Letter pages, a large image is shrunk to fit inside the margins. A small image is not enlarged. It stays at its own size in the middle of the page, where one pixel takes one point (1/72 inch). If you want no white space, choose Fit to Image and set the margin to 0. With Auto orientation, a wide image gets a landscape page.</p>
        <p style={{ marginTop: "0.75rem" }}>The file picker shows every image type, but the tool can only use formats your browser can open. JPG and PNG go into the PDF as they are. WebP, BMP and GIF are first saved as JPG, and any transparent area becomes white. HEIC photos from an iPhone and TIFF files fail in most browsers. When a file cannot be read, an error names it after you click Convert, and no PDF is made until you remove it. Convert HEIC photos with <Link href="/heic-to-jpg" style={{ color: "var(--primary)", textDecoration: "underline" }}>HEIC to JPG</Link> first.</p>
        <p style={{ marginTop: "0.75rem" }}>The tool does not compress the PDF, so many large photos make a large file. If a form has a size limit, use <Link href="/compress-pdf" style={{ color: "var(--primary)", textDecoration: "underline" }}>Compress PDF</Link> or <Link href="/compress-pdf-to-200kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>Compress PDF to 200KB</Link> afterwards. To add the pages to a PDF you already have, use <Link href="/merge-pdf" style={{ color: "var(--primary)", textDecoration: "underline" }}>Merge PDF</Link>. For more detail, read <Link href="/blog/how-to-convert-jpg-to-pdf" style={{ color: "var(--primary)", textDecoration: "underline" }}>how to combine photos into one PDF</Link>.</p>
      </section>
    </ToolLayout>
    </ErrorBoundary>
  );
}
