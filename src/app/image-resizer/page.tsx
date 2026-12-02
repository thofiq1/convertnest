"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { validateFileSize, isDuplicateFile } from "@/utils/fileValidation";
import { extFromMime, originalOutputMime, baseName, uniqueName, isHeicFile, isImageFile, unsupportedFileMessage, decodeErrorMessage } from "@/lib/imageOutput";

interface ResizedImage {
  file: File;
  previewUrl: string;
  originalWidth: number;
  originalHeight: number;
  resizedBlob: Blob | null;
  resizedUrl: string | null;
  processing: boolean;
  /** Extension matching the bytes in resizedBlob (set when the result is produced). */
  outExt: string;
  error: string | null;
}

const MAX_DIM = 16384;
const clampDim = (n: number) => Math.min(MAX_DIM, Math.max(1, Math.round(Number.isFinite(n) ? n : 1)));

const socialPresets = [
  { label: "Instagram Post", w: 1080, h: 1080 },
  { label: "Instagram Story", w: 1080, h: 1920 },
  { label: "Facebook Cover", w: 820, h: 312 },
  { label: "Twitter Header", w: 1500, h: 500 },
  { label: "YouTube Thumbnail", w: 1280, h: 720 },
  { label: "LinkedIn Banner", w: 1584, h: 396 },
  { label: "Full HD", w: 1920, h: 1080 },
  { label: "4K", w: 3840, h: 2160 },
];

export default function ImageResizer() {
  const [images, setImages] = useState<ResizedImage[]>([]);
  const [mode, setMode] = useState<"exact" | "percentage" | "preset">("exact");
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockAspect, setLockAspect] = useState(true);
  const [percentage, setPercentage] = useState(50);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [outputFormat, setOutputFormat] = useState<"original" | "jpeg" | "png" | "webp">("original");
  const [quality, setQuality] = useState(92);
  const [dragOver, setDragOver] = useState(false);

  const [sizeWarnings, setSizeWarnings] = useState<string[]>([]);

  // Cleanup Object URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.previewUrl) URL.revokeObjectURL(img.previewUrl);
        if (img.resizedUrl) URL.revokeObjectURL(img.resizedUrl);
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

  const resizeImage = async (
    file: File, targetW: number, targetH: number, fmt: string, q: number, cover = false
  ): Promise<{ blob: Blob; url: string }> => {
    targetW = clampDim(targetW);
    targetH = clampDim(targetH);
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(decodeErrorMessage(file)));
      };
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error("Canvas not supported by your browser"));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        let mimeType: string;
        if (fmt === "original") {
          mimeType = originalOutputMime(file.type);
        } else {
          const mimeMap: Record<string, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
          mimeType = mimeMap[fmt] || "image/jpeg";
        }

        if (mimeType === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        if (cover) {
          // Scale to fill the target, then centre-crop the overflow so nothing is stretched.
          const iw = img.naturalWidth || img.width;
          const ih = img.naturalHeight || img.height;
          const s = Math.max(targetW / iw, targetH / ih);
          const sw = targetW / s;
          const sh = targetH / s;
          ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, targetW, targetH);
        } else {
          ctx.drawImage(img, 0, 0, targetW, targetH);
        }

        const qualityParam = mimeType === "image/png" ? undefined : q / 100;
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              URL.revokeObjectURL(url);
              reject(new Error("Failed to resize image"));
              return;
            }
            const resUrl = URL.createObjectURL(blob);
            canvas.width = 0;
            canvas.height = 0;
            URL.revokeObjectURL(url);
            resolve({ blob, url: resUrl });
          },
          mimeType,
          qualityParam
        );
      };
      img.src = url;
    });
  };

  // Shrink both sides by the same factor so hitting the size limit never distorts the picture.
  const fitProportional = (w: number, h: number): [number, number] => {
    const k = Math.min(1, MAX_DIM / Math.max(w, h, 1));
    return [clampDim(w * k), clampDim(h * k)];
  };

  const getTargetDimensions = (origW: number, origH: number): [number, number] => {
    if (mode === "percentage") {
      return fitProportional(origW * percentage / 100, origH * percentage / 100);
    }
    if (mode === "preset") {
      const preset = socialPresets[selectedPreset];
      return [preset.w, preset.h];
    }
    // exact
    if (lockAspect) {
      const aspect = origW / origH;
      return fitProportional(width, width / aspect);
    }
    return [clampDim(width), clampDim(height)];
  };

  const exactInvalid = mode === "exact" && (!(width >= 1) || (!lockAspect && !(height >= 1)));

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

    const existingFiles = images.map((img) => img.file);
    const unique = accepted.filter((f) => !isDuplicateFile(f, existingFiles));
    if (unique.length < accepted.length) {
      warnings.push(`${accepted.length - unique.length} duplicate file(s) skipped.`);
    }
    const newImages: ResizedImage[] = [];
    for (const file of unique) {
      const url = URL.createObjectURL(file);
      try {
        const dims = await new Promise<{ w: number; h: number }>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve({ w: img.width, h: img.height });
          img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(decodeErrorMessage(file))); };
          img.src = url;
        });
        newImages.push({
          file, previewUrl: url,
          originalWidth: dims.w, originalHeight: dims.h,
          resizedBlob: null, resizedUrl: null, processing: false, outExt: "", error: null,
        });
      } catch (err) {
        warnings.push(`${file.name}: ${err instanceof Error ? err.message : "couldn't be opened"}`);
      }
    }
    setSizeWarnings(warnings);

    setImages((prev) => [...prev, ...newImages]);
    if (newImages.length > 0 && mode === "exact") {
      setWidth(newImages[0].originalWidth);
      setHeight(newImages[0].originalHeight);
    }
  }, [mode, images]);

  const resizeAll = async () => {
    if (exactInvalid) return;
    const current = [...images];
    setImages((prev) => prev.map((img) => ({ ...img, processing: true, resizedBlob: null, resizedUrl: null, error: null })));

    for (const img of current) {
      let result: Partial<ResizedImage>;
      try {
        const [tw, th] = getTargetDimensions(img.originalWidth, img.originalHeight);
        const { blob, url } = await resizeImage(img.file, tw, th, outputFormat, quality, mode === "preset");
        result = { resizedBlob: blob, resizedUrl: url, outExt: extFromMime(blob.type), error: null };
      } catch (err) {
        result = { resizedBlob: null, resizedUrl: null, error: err instanceof Error ? err.message : `Couldn't resize ${img.file.name}` };
      }
      setImages((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((r) => r.file === img.file);
        if (idx >= 0) updated[idx] = { ...updated[idx], ...result, processing: false };
        return updated;
      });
    }
    // Safety net: never leave a row (and the Resize button) stuck in the busy state.
    setImages((prev) => prev.map((img) => (img.processing ? { ...img, processing: false } : img)));
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const downloadSingle = (img: ResizedImage) => {
    if (!img.resizedUrl) return;
    const a = document.createElement("a");
    a.href = img.resizedUrl;
    a.download = baseName(img.file.name) + `-resized.${img.outExt}`;
    a.click();
  };

  const downloadAll = async () => {
    const completed = images.filter((img) => img.resizedBlob);
    if (completed.length === 0) return;
    if (completed.length === 1) { downloadSingle(completed[0]); return; }

    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    const used = new Set<string>();
    completed.forEach((img) => {
      zip.file(uniqueName(baseName(img.file.name) + `-resized.${img.outExt}`, used), img.resizedBlob!);
    });
    const blob = await zip.generateAsync({ type: "blob" });
    const a = document.createElement("a");
    const zipUrl = URL.createObjectURL(blob);
    a.href = zipUrl;
    a.download = "resized-images.zip";
    a.click();
    URL.revokeObjectURL(zipUrl);
  };

  const completedCount = images.filter((img) => img.resizedBlob).length;

  return (
    <ErrorBoundary>
    <ToolLayout
      slug="image-resizer"
      title="Image Resizer (Resize Image in Pixels)"
      description="Resize images to exact pixels, by percentage or to a social media size. Resize one image or many at once. Free, no signup, nothing uploaded."
      related={["image-crop", "image-compressor", "image-converter"]}
      guides={["how-to-resize-signature-for-online-form", "how-to-reduce-image-size-for-website"]}
      faqs={[
        { question: "How do I resize without stretching my photo?", answer: "Use Exact Size with the lock on, or Percentage. Both keep the original shape. With the lock on you type the width and the tool works out the height." },
        { question: "Do the social media presets crop my image?", answer: "Yes, if the shape is different. A preset scales your photo to fill its exact width and height and trims the edges evenly from the centre, so nothing is stretched. To choose the crop yourself, use the Crop Image tool first." },
        { question: "Can I make an image larger?", answer: "Yes. You can type bigger dimensions, or set Percentage up to 200%. The image gets more pixels but no new detail, so a much larger copy will look soft. The longest side can be at most 16,384 pixels." },
        { question: "Can I resize several images at once?", answer: "Yes. Add several images and the same settings apply to all of them. Download each one or all of them as a ZIP file." },
        { question: "Does resizing also reduce the file size?", answer: "Fewer pixels usually means a smaller file. The tool does not aim at a KB size, though. If a form needs a file under a fixed limit, use one of the compress-image-to-KB tools." },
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
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📐</div>
        <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>Drop images here or click to browse</p>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>Resize to any dimension or social media size</p>
      </div>

      {images.length > 0 && (
        <div style={{ marginTop: "1.5rem" }}>
          {/* Mode tabs */}
          <div style={{ display: "flex", gap: "0", marginBottom: "1rem", borderRadius: "0.5rem", overflow: "hidden", border: "1px solid var(--card-border)" }}>
            {([
              { key: "exact" as const, label: "Exact Size" },
              { key: "percentage" as const, label: "Percentage" },
              { key: "preset" as const, label: "Social Media" },
            ]).map((m) => (
              <button key={m.key} onClick={() => setMode(m.key)}
                style={{
                  flex: 1, padding: "0.6rem", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem",
                  background: mode === m.key ? "var(--primary)" : "var(--card-bg)",
                  color: mode === m.key ? "#fff" : "var(--foreground)", transition: "all 0.15s",
                }}>
                {m.label}
              </button>
            ))}
          </div>

          {/* Settings */}
          <div style={{
            padding: "1rem", background: "var(--card-bg)", border: "1px solid var(--card-border)",
            borderRadius: "0.5rem", marginBottom: "1rem",
          }}>
            {mode === "exact" && (
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-end", flexWrap: "wrap" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Width (px)</label>
                  <input type="number" value={width || ""} onChange={(e) => {
                    const w = parseInt(e.target.value) || 0;
                    setWidth(w);
                    if (lockAspect && images.length > 0) {
                      const aspect = images[0].originalWidth / images[0].originalHeight;
                      setHeight(w > 0 ? fitProportional(w, w / aspect)[1] : 0);
                    }
                  }}
                    style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.3rem", background: "var(--card-bg)", fontSize: "0.9rem" }}
                  />
                </div>
                <button onClick={() => setLockAspect(!lockAspect)}
                  style={{
                    padding: "0.5rem", border: "1px solid var(--card-border)", borderRadius: "0.3rem",
                    background: lockAspect ? "var(--primary)" : "var(--card-bg)",
                    color: lockAspect ? "#fff" : "var(--foreground)",
                    cursor: "pointer", fontSize: "1rem", marginBottom: "1px",
                  }}>
                  {lockAspect ? "🔗" : "🔓"}
                </button>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Height (px)</label>
                  <input type="number" value={height || ""} onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                    disabled={lockAspect}
                    style={{
                      width: "100%", padding: "0.5rem", border: "1px solid var(--card-border)",
                      borderRadius: "0.3rem", background: "var(--card-bg)", fontSize: "0.9rem",
                      opacity: lockAspect ? 0.5 : 1,
                    }}
                  />
                </div>
              </div>
            )}

            {mode === "percentage" && (
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>
                  Scale: {percentage}%
                </label>
                <input type="range" min="10" max="200" step="5" value={percentage}
                  onChange={(e) => setPercentage(parseInt(e.target.value))}
                  style={{ width: "100%" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--muted)" }}>
                  <span>10%</span><span>100%</span><span>200%</span>
                </div>
              </div>
            )}

            {mode === "preset" && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "0.5rem" }}>
                {socialPresets.map((preset, i) => (
                  <button key={i} onClick={() => setSelectedPreset(i)}
                    style={{
                      padding: "0.6rem", border: selectedPreset === i ? "2px solid var(--primary)" : "1px solid var(--card-border)",
                      borderRadius: "0.3rem", background: selectedPreset === i ? "rgba(37,99,235,0.06)" : "var(--card-bg)",
                      cursor: "pointer", textAlign: "left", transition: "all 0.15s",
                    }}>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{preset.label}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--muted)" }}>{preset.w} × {preset.h}</div>
                  </button>
                ))}
                <p style={{ gridColumn: "1 / -1", fontSize: "0.75rem", color: "var(--muted)", margin: 0 }}>
                  Images are scaled to fill the preset and cropped to fit (centred), so nothing is stretched.
                </p>
              </div>
            )}

            {exactInvalid && (
              <p style={{ fontSize: "0.8rem", color: "#ef4444", marginTop: "0.5rem" }}>
                Width{lockAspect ? "" : " and height"} must be at least 1px.
              </p>
            )}

            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem" }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>Output Format</label>
                <select value={outputFormat} onChange={(e) => setOutputFormat(e.target.value as "original" | "jpeg" | "png" | "webp")}
                  style={{ width: "100%", padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid var(--card-border)", background: "var(--card-bg)", fontSize: "0.85rem" }}>
                  <option value="original">Keep Original</option>
                  <option value="jpeg">JPEG</option>
                  <option value="png">PNG</option>
                  <option value="webp">WebP</option>
                </select>
              </div>
              {(outputFormat === "jpeg" || outputFormat === "webp") && (
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.3rem" }}>
                    Quality: {quality}%
                  </label>
                  <input type="range" min="10" max="100" step="5" value={quality}
                    onChange={(e) => setQuality(parseInt(e.target.value))}
                    style={{ width: "100%" }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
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
                    if (img.resizedUrl) URL.revokeObjectURL(img.resizedUrl);
                  });
                  setImages([]);
                }}
                className="btn-secondary" style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem", color: "#ef4444" }}>
                Clear All
              </button>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
              {images.length} image{images.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* File list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
            {images.map((img, i) => {
              const [tw, th] = getTargetDimensions(img.originalWidth, img.originalHeight);
              return (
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
                      {img.processing ? "Resizing..." : img.error ? (
                        <span style={{ color: "#ef4444" }}>
                          {img.error}
                          {isHeicFile(img.file) && <> · <a href="/heic-to-jpg" style={{ color: "var(--primary)" }}>Open HEIC to JPG</a></>}
                        </span>
                      ) : (
                        <>
                          {img.originalWidth}×{img.originalHeight} → {tw}×{th}
                          {img.resizedBlob && <span style={{ marginLeft: "0.4rem" }}>({formatSize(img.resizedBlob.size)})</span>}
                        </>
                      )}
                    </div>
                  </div>
                  {img.resizedUrl && (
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
              );
            })}
          </div>

          <button onClick={resizeAll} disabled={exactInvalid || images.some((img) => img.processing)} className="btn-primary"
            style={{ width: "100%", padding: "0.85rem", fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
            {images.some((img) => img.processing) ? "Resizing..." : `Resize ${images.length} Image${images.length !== 1 ? "s" : ""}`}
          </button>

          {completedCount > 0 && (
            <button onClick={downloadAll} className="btn-secondary"
              style={{ width: "100%", padding: "0.75rem", fontSize: "0.9rem", fontWeight: 600 }}>
              {completedCount > 1 ? `Download All ${completedCount} (ZIP)` : "Download Resized Image"}
            </button>
          )}
        </div>
      )}

      <section style={{ marginTop: "3rem", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          How to resize an image
        </h2>
        <ol style={{ paddingLeft: "1.25rem", listStyle: "decimal" }}>
          <li style={{ marginBottom: "0.35rem" }}>Drop your images on the box above, or click it to browse. The images open in your browser and are not uploaded.</li>
          <li style={{ marginBottom: "0.35rem" }}>Choose a mode: Exact Size to type the width and height in pixels, Percentage to scale from 10% to 200%, or Social Media to pick a ready size.</li>
          <li style={{ marginBottom: "0.35rem" }}>Pick an output format. Keep Original is selected for you. For JPEG and WebP you can also set the quality.</li>
          <li style={{ marginBottom: "0.35rem" }}>Click Resize, then download each image or all of them in a single ZIP file.</li>
        </ol>

        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          Good to know
        </h2>
        <p>In Exact Size mode the lock is on at first. You type the width and the height follows, so the picture keeps its shape. When you resize several images with the lock on, each one gets that width and its own matching height. Turn the lock off to type both numbers. The picture is then stretched to fit them if the shape is different.</p>
        <p style={{ marginTop: "0.75rem" }}>The Social Media sizes are Instagram Post (1080 x 1080), Instagram Story (1080 x 1920), Facebook Cover (820 x 312), Twitter Header (1500 x 500), YouTube Thumbnail (1280 x 720), LinkedIn Banner (1584 x 396), Full HD (1920 x 1080) and 4K (3840 x 2160). A preset fills the whole size and trims what does not fit, from the centre. To decide what is cut, use <Link href="/image-crop" style={{ color: "var(--primary)", textDecoration: "underline" }}>Crop Image</Link> first.</p>
        <p style={{ marginTop: "0.75rem" }}>Keep Original saves a PNG as a PNG and a WebP as a WebP. Other types are saved as JPG. JPEG cannot store transparency, so transparent areas become white in a JPEG. Each image can be up to 50 MB, and the longest side of the result can be at most 16,384 pixels.</p>
        <p style={{ marginTop: "0.75rem" }}>The resizer sets pixels, not file size. To get under a KB limit, use <Link href="/compress-image-to-50kb" style={{ color: "var(--primary)", textDecoration: "underline" }}>Compress Image to 50KB</Link> or the <Link href="/image-compressor" style={{ color: "var(--primary)", textDecoration: "underline" }}>Image Compressor</Link>. For signatures on application forms, read <Link href="/blog/how-to-resize-signature-for-online-form" style={{ color: "var(--primary)", textDecoration: "underline" }}>how to resize a signature for online forms</Link>.</p>
      </section>
    </ToolLayout>
    </ErrorBoundary>
  );
}
