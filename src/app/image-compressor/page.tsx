"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { validateFileSize, isDuplicateFile } from "@/utils/fileValidation";
import { extFromMime, originalOutputMime, baseName, fileExt, uniqueName, isHeicFile, isImageFile, unsupportedFileMessage, decodeErrorMessage } from "@/lib/imageOutput";

interface ImageResult {
  file: File;
  previewUrl: string;
  compressedBlob: Blob | null;
  compressedUrl: string | null;
  originalSize: number;
  compressedSize: number;
  processing: boolean;
  /** Extension matching the bytes in compressedBlob (set when the result is produced). */
  outExt: string;
  /** Output format setting used to produce this result. */
  fmtUsed: string;
  keptOriginal: boolean;
  error: string | null;
}

function savedLabel(original: number, compressed: number): string {
  if (original <= 0) return "0% saved";
  const pct = Math.round((1 - compressed / original) * 100);
  return pct >= 0 ? `${pct}% saved` : `${-pct}% larger`;
}

export default function ImageCompressor() {
  const [images, setImages] = useState<ImageResult[]>([]);
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState(0);
  const [outputFormat, setOutputFormat] = useState<"original" | "jpeg" | "webp">("original");
  const [dragOver, setDragOver] = useState(false);

  const [sizeWarnings, setSizeWarnings] = useState<string[]>([]);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.previewUrl) URL.revokeObjectURL(img.previewUrl);
        if (img.compressedUrl) URL.revokeObjectURL(img.compressedUrl);
      });
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Warn before leaving page with active work
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (images.length > 0 || images.some((img) => img.processing)) { e.preventDefault(); }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [images]);

  const compressImage = async (file: File, q: number, mw: number, fmt: string): Promise<{ blob: Blob; url: string; resized: boolean }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(decodeErrorMessage(file))); };
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        const resized = mw > 0 && w > mw;
        if (resized) {
          h = Math.round(h * (mw / w));
          w = mw;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) { URL.revokeObjectURL(url); reject(new Error("Canvas not supported")); return; }
        let mimeType: string;
        if (fmt === "original") {
          mimeType = originalOutputMime(file.type);
        } else {
          mimeType = fmt === "webp" ? "image/webp" : "image/jpeg";
        }
        // JPEG has no transparency: without a white fill, clear areas turn black.
        if (mimeType === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);

        const qualityParam = mimeType === "image/png" ? undefined : q / 100;

        canvas.toBlob(
          (blob) => {
            if (!blob) { URL.revokeObjectURL(url); reject(new Error("Failed to compress image")); return; }
            const compUrl = URL.createObjectURL(blob);
            canvas.width = 0;
            canvas.height = 0;
            URL.revokeObjectURL(url);
            resolve({ blob, url: compUrl, resized });
          },
          mimeType,
          qualityParam
        );
      };
      img.src = url;
    });
  };

  // Compress one file; never throws. Returns the fields to merge into its row.
  const processOne = async (file: File, q: number, mw: number, fmt: string): Promise<Partial<ImageResult>> => {
    try {
      const { blob, url, resized } = await compressImage(file, q, mw, fmt);
      const sameFormat = fmt === "original" || blob.type === file.type;
      if (blob.size >= file.size && sameFormat && !resized) {
        // Compression made it bigger: hand back the original file untouched.
        URL.revokeObjectURL(url);
        return {
          compressedBlob: file, compressedUrl: URL.createObjectURL(file), compressedSize: file.size,
          outExt: fileExt(file.name) || extFromMime(file.type), keptOriginal: true, fmtUsed: fmt, error: null, processing: false,
        };
      }
      return {
        compressedBlob: blob, compressedUrl: url, compressedSize: blob.size,
        outExt: extFromMime(blob.type), keptOriginal: false, fmtUsed: fmt, error: null, processing: false,
      };
    } catch (err) {
      return {
        compressedBlob: null, compressedUrl: null, compressedSize: 0, keptOriginal: false, fmtUsed: fmt, processing: false,
        error: err instanceof Error ? err.message : `Couldn't compress ${file.name}`,
      };
    }
  };

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files) return;
    const all = Array.from(files);
    const imgFiles = all.filter(isImageFile);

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

    // Filter duplicates
    const existingFiles = images.map((img) => img.file);
    const unique = accepted.filter((f) => !isDuplicateFile(f, existingFiles));
    if (unique.length < accepted.length) {
      warnings.push(`${accepted.length - unique.length} duplicate file(s) skipped.`);
    }
    setSizeWarnings(warnings);

    const newImages: ImageResult[] = unique.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      compressedBlob: null,
      compressedUrl: null,
      originalSize: file.size,
      compressedSize: 0,
      processing: true,
      outExt: "",
      fmtUsed: outputFormat,
      keptOriginal: false,
      error: null,
    }));

    setImages((prev) => [...prev, ...newImages]);

    for (let i = 0; i < unique.length; i++) {
      const currentFile = unique[i];
      const result = await processOne(currentFile, quality, maxWidth, outputFormat);
      setImages((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((r) => r.file === currentFile);
        if (idx >= 0) updated[idx] = { ...updated[idx], ...result };
        return updated;
      });
    }
  }, [quality, maxWidth, outputFormat, images]);

  const recompressAll = async () => {
    const currentImages = [...images];
    setImages(currentImages.map((img) => ({ ...img, processing: true, compressedBlob: null, compressedUrl: null, compressedSize: 0, error: null, keptOriginal: false })));

    for (const img of currentImages) {
      const result = await processOne(img.file, quality, maxWidth, outputFormat);
      setImages((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((r) => r.file === img.file);
        if (idx >= 0) updated[idx] = { ...updated[idx], ...result };
        return updated;
      });
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const downloadSingle = (img: ImageResult) => {
    if (!img.compressedUrl) return;
    const a = document.createElement("a");
    a.href = img.compressedUrl;
    a.download = baseName(img.file.name) + `-compressed.${img.outExt}`;
    a.click();
  };

  const downloadAll = async () => {
    const completed = images.filter((img) => img.compressedBlob);
    if (completed.length === 0) return;
    if (completed.length === 1) { downloadSingle(completed[0]); return; }

    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    const used = new Set<string>();
    completed.forEach((img) => {
      zip.file(uniqueName(baseName(img.file.name) + `-compressed.${img.outExt}`, used), img.compressedBlob!);
    });
    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "compressed-images.zip";
    a.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const doneImages = images.filter((img) => img.compressedBlob);
  const totalOriginal = doneImages.reduce((sum, img) => sum + img.originalSize, 0);
  const totalCompressed = doneImages.reduce((sum, img) => sum + img.compressedSize, 0);
  const completedCount = doneImages.length;
  const formatStale = images.some((img) => !img.processing && img.fmtUsed !== outputFormat);

  return (
    <ErrorBoundary>
    <ToolLayout
      slug="image-compressor"
      title="Image Compressor (Compress JPG, PNG, WebP)"
      description="Make JPG, PNG and WebP images smaller. Set the quality, limit the width and choose the output format. Free, no signup, nothing uploaded."
      related={["image-resizer", "image-converter", "image-crop"]}
      guides={["how-to-compress-image-to-50kb"]}
      faqs={[
        { question: "Which format gives the smallest file?", answer: "WebP usually gives the smallest file, then JPEG. PNG files are larger because PNG does not throw away any detail. Check that the place you are sending the image accepts WebP before you choose it." },
        { question: "Will compression make my image blurry?", answer: "At 70 to 80 percent quality most photos still look fine at normal size. At low settings you will see blocky areas and soft edges. Compare the result with your original before you use it." },
        { question: "Why did my PNG not get smaller?", answer: "With Keep Original, a PNG is saved again as a PNG, and the quality slider has no effect on PNG. Choose JPEG or WebP as the output format, or set a Max Width, to make it smaller. If nothing is saved, the tool returns your original file." },
        { question: "Can I compress several images at once?", answer: "Yes. Add as many images as you need. The same settings apply to all of them, and you can download each file or all of them in one ZIP." },
        { question: "Is it free, and are my images uploaded?", answer: "The images are compressed inside your browser and never leave your device. The tool is free with no signup and adds no watermark. The site is paid for by ads. Each image can be up to 50 MB." },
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
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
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
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🗜</div>
        <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>Drop images here or click to browse</p>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>Supports JPG, PNG, WebP, BMP</p>
      </div>

      {images.length > 0 && (
        <div style={{ marginTop: "1.5rem" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem", marginBottom: "1rem",
            padding: "1rem", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "0.5rem",
          }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>
                Quality: {quality}%
              </label>
              <input type="range" min="10" max="100" step="5" value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                style={{ width: "100%" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--muted)" }}>
                <span>Smaller</span><span>Better</span>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Max Width</label>
              <select value={maxWidth} onChange={(e) => setMaxWidth(parseInt(e.target.value))}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid var(--card-border)", background: "var(--card-bg)", fontSize: "0.85rem" }}>
                <option value="0">No resize</option>
                <option value="3840">3840px (4K)</option>
                <option value="1920">1920px (Full HD)</option>
                <option value="1280">1280px (HD)</option>
                <option value="800">800px (Web)</option>
                <option value="400">400px (Thumbnail)</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Output Format</label>
              <select value={outputFormat} onChange={(e) => setOutputFormat(e.target.value as "original" | "jpeg" | "webp")}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid var(--card-border)", background: "var(--card-bg)", fontSize: "0.85rem" }}>
                <option value="original">Keep Original</option>
                <option value="jpeg">JPEG</option>
                <option value="webp">WebP</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <button onClick={recompressAll} className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}>
                Re-compress with new settings
              </button>
              {formatStale && (
                <span style={{ fontSize: "0.8rem", color: "#b45309", alignSelf: "center" }}>
                  Format changed. Click Re-compress to apply it.
                </span>
              )}
              <button
                onClick={() => {
                  const input = document.createElement("input");
                  input.type = "file"; input.accept = "image/*"; input.multiple = true;
                  input.onchange = () => handleFiles(input.files); input.click();
                }}
                className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}>
                + Add More
              </button>
              <button
                onClick={() => {
                  images.forEach((img) => {
                    if (img.previewUrl) URL.revokeObjectURL(img.previewUrl);
                    if (img.compressedUrl) URL.revokeObjectURL(img.compressedUrl);
                  });
                  setImages([]);
                }}
                className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem", color: "#ef4444" }}>
                Clear All
              </button>
            </div>
            {completedCount > 0 && totalOriginal > 0 && (
              <div style={{ fontSize: "0.85rem", textAlign: "right" }}>
                <span style={{ color: "var(--muted)" }}>{formatSize(totalOriginal)} → </span>
                <span style={{ fontWeight: 700, color: totalCompressed < totalOriginal ? "#22c55e" : "#ef4444" }}>
                  {formatSize(totalCompressed)}
                </span>
                <span style={{ color: "var(--muted)", marginLeft: "0.3rem" }}>
                  ({savedLabel(totalOriginal, totalCompressed)})
                </span>
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
            {images.map((img, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.6rem 0.75rem", background: "var(--card-bg)",
                border: "1px solid var(--card-border)", borderRadius: "0.5rem",
              }}>
                <div style={{
                  width: "48px", height: "48px", borderRadius: "0.25rem", overflow: "hidden",
                  flexShrink: 0, background: "#f8f8f8",
                }}>
                  <img src={img.previewUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {img.file.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    {img.processing ? (
                      <span>Compressing...</span>
                    ) : img.error ? (
                      <span style={{ color: "#ef4444" }}>
                        {img.error}
                        {isHeicFile(img.file) && <> · <a href="/heic-to-jpg" style={{ color: "var(--primary)" }}>Open HEIC to JPG</a></>}
                      </span>
                    ) : img.keptOriginal ? (
                      <>
                        {formatSize(img.originalSize)}
                        <span style={{ marginLeft: "0.4rem", fontWeight: 600, color: "#22c55e" }}>
                          Already optimized, kept original
                        </span>
                      </>
                    ) : (
                      <>
                        {formatSize(img.originalSize)} → {formatSize(img.compressedSize)}
                        <span style={{
                          marginLeft: "0.4rem", fontWeight: 600,
                          color: img.compressedSize < img.originalSize ? "#22c55e" : "#ef4444",
                        }}>
                          {savedLabel(img.originalSize, img.compressedSize)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                {img.compressedUrl && (
                  <button onClick={() => downloadSingle(img)}
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem", padding: "0.25rem", flexShrink: 0 }}>
                    ⬇
                  </button>
                )}
                <button onClick={() => removeImage(i)}
                  style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: "1rem", padding: "0.25rem", flexShrink: 0 }}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          {completedCount > 0 && (
            <button onClick={downloadAll} className="btn-primary"
              style={{ width: "100%", padding: "0.85rem", fontSize: "1rem", fontWeight: 700 }}>
              {completedCount > 1 ? `Download All ${completedCount} Images (ZIP)` : "Download Compressed Image"}
            </button>
          )}
        </div>
      )}

      <section style={{ marginTop: "3rem", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          How to compress an image
        </h2>
        <ol style={{ paddingLeft: "1.25rem", listStyle: "decimal" }}>
          <li style={{ marginBottom: "0.35rem" }}>Drop your images on the box above, or click it to browse. They are compressed in your browser right away at 75% quality.</li>
          <li style={{ marginBottom: "0.35rem" }}>To change the result, move the Quality slider (10% to 100%), pick a Max Width, or choose JPEG or WebP as the Output Format.</li>
          <li style={{ marginBottom: "0.35rem" }}>Click Re-compress with new settings. Each image shows its size before and after.</li>
          <li style={{ marginBottom: "0.35rem" }}>Download one image, or all of them in a single ZIP file.</li>
        </ol>

        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          Good to know
        </h2>
        <p>Keep Original saves a PNG as a PNG and a WebP as a WebP. Every other type, such as BMP or GIF, is saved as a JPG. The quality slider works for JPEG and WebP only. A PNG is saved without loss, so it often does not shrink unless you also set a Max Width or switch the output to JPEG or WebP.</p>
        <p style={{ marginTop: "0.75rem" }}>If compressing does not make a file smaller, the tool gives you back the original instead. JPEG cannot store transparency, so transparent areas become white when the output is JPEG. Max Width only makes wide images narrower. It never enlarges a small image. Images that are saved again lose their EXIF data, such as the camera model and GPS location.</p>
        <p style={{ marginTop: "0.75rem" }}>This tool works by quality, not by a target size. If a form asks for a file under a fixed limit, use <Link href="/compress-image-to-20kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>Compress Image to 20KB</Link>, <Link href="/compress-image-to-50kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>50KB</Link>, <Link href="/compress-image-to-100kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>100KB</Link> or <Link href="/compress-image-to-200kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>200KB</Link>. To set exact pixel dimensions, use the <Link href="/image-resizer" style={{ color: "var(--primary)", textDecoration: "underline" }}>Image Resizer</Link>. iPhone HEIC photos need <Link href="/heic-to-jpg" style={{ color: "var(--primary)", textDecoration: "underline" }}>HEIC to JPG</Link> first. For website images, read <Link href="/blog/how-to-reduce-image-size-for-website" style={{ color: "var(--primary)", textDecoration: "underline" }}>how to reduce image size for your website</Link>.</p>
      </section>
    </ToolLayout>
    </ErrorBoundary>
  );
}
