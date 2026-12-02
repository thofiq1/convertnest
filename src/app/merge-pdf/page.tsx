"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { loadPdf } from "@/lib/pdfOpen";
import Link from "next/link";
import ToolLayout from "@/components/ToolLayout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { validateFileSize, isDuplicateFile } from "@/utils/fileValidation";

interface PdfFileEntry {
  file: File;
  thumbnailUrl: string | null;
  pageCount: number;
}

export default function MergePDF() {
  const [entries, setEntries] = useState<PdfFileEntry[]>([]);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Mirrors the files currently in the list so duplicate checks never see stale state
  const filesRef = useRef<File[]>([]);
  useEffect(() => { filesRef.current = entries.map((e) => e.file); }, [entries]);

  const generateThumbnail = async (file: File): Promise<{ url: string; pages: number }> => {
    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 0.3 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return { url: "", pages: 0 };
      await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      const url = canvas.toDataURL("image/jpeg", 0.7);
      canvas.width = 0;
      canvas.height = 0;
      const pages = pdf.numPages;
      void pdf.loadingTask.destroy(); // stop this file's pdf.js worker
      return { url, pages };
    } catch {
      return { url: "", pages: 0 };
    }
  };

  // Warn before leaving with unsaved work
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (entries.length > 0 || processing) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [entries, processing]);

  const handleFiles = useCallback(async (newFiles: FileList | null) => {
    if (!newFiles) return;
    const all = Array.from(newFiles);
    const isPdf = (f: File) => f.type === "application/pdf" || /\.pdf$/i.test(f.name);
    const pdfFiles = all.filter(isPdf);
    const messages: string[] = all.filter((f) => !isPdf(f)).map((f) => `${f.name} isn't a PDF.`);
    setResultUrl(null);

    // Validate file sizes and filter duplicates
    const accepted: File[] = [];
    for (const f of pdfFiles) {
      const validation = validateFileSize(f, "pdf");
      if (!validation.valid) { alert(validation.error); continue; }
      if (validation.warning) alert(validation.warning);
      accepted.push(f);
    }

    const known = [...filesRef.current];
    const unique: File[] = [];
    for (const f of accepted) {
      if (isDuplicateFile(f, known)) { messages.push(`${f.name} is already added.`); continue; }
      known.push(f);
      unique.push(f);
    }
    filesRef.current = known;
    setNotice(messages.length ? messages.join(" ") : null);
    const newEntries: PdfFileEntry[] = unique.map((file) => ({ file, thumbnailUrl: null, pageCount: 0 }));
    // Re-check against the latest state inside the updater as well
    setEntries((prev) => [
      ...prev,
      ...newEntries.filter((e) => !isDuplicateFile(e.file, prev.map((p) => p.file))),
    ]);

    const addedFiles = newEntries.map((e) => e.file);
    for (let i = 0; i < addedFiles.length; i++) {
      const { url, pages } = await generateThumbnail(addedFiles[i]);
      setEntries((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex((e) => e.file === addedFiles[i]);
        if (idx >= 0) {
          updated[idx] = { ...updated[idx], thumbnailUrl: url, pageCount: pages };
        }
        return updated;
      });
    }
  }, []);

  const removeFile = (index: number) => {
    setEntries((prev) => prev.filter((_, i) => i !== index));
    setResultUrl(null);
  };

  const handleDragStart = (index: number) => setDragIndex(index);
  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index) setDragOverIndex(index);
  };
  const handleDrop = (index: number) => {
    if (dragIndex !== null && dragIndex !== index) {
      setEntries((prev) => {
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

  const mergingRef = useRef(false);
  const merge = async () => {
    if (entries.length < 2 || mergingRef.current) return;
    mergingRef.current = true;
    setProcessing(true);
    setResultUrl(null);
    let currentName = "";
    try {
      const { PDFDocument } = await import("pdf-lib");
      const { collectFields, attachForm } = await import("@/lib/mergeForms");
      const mergedPdf = await PDFDocument.create();
      const forms = [];
      for (const entry of entries) {
        currentName = entry.file.name;
        const arrayBuffer = await entry.file.arrayBuffer();
        const pdf = await loadPdf(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
        // Keep fillable form fields editable in the merged file (best effort).
        try { forms.push(collectFields(mergedPdf, pdf, copiedPages)); } catch { forms.push(null); }
      }
      currentName = "";
      try { attachForm(mergedPdf, forms); } catch { /* forms stay visible but not editable */ }
      const mergedBytes = await mergedPdf.save();
      const blob = new Blob([mergedBytes as BlobPart], { type: "application/pdf" });
      setResultUrl(URL.createObjectURL(blob));
    } catch (err: unknown) {
      console.error("Merge error:", err);
      const msg = err instanceof Error ? err.message : "";
      if (msg.toLowerCase().includes("encrypt") || msg.toLowerCase().includes("password")) {
        alert(`${currentName || "One of these PDFs"} needs a password to open. Unlock it first with the PDF Unlock tool, then merge.`);
      } else {
        alert(currentName ? `Couldn't read ${currentName} — it may be damaged or not a real PDF. Remove it and try again.` : "Error merging PDFs. Please check your files and try again.");
      }
    }
    mergingRef.current = false;
    setProcessing(false);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  // Cleanup result URL on unmount
  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalSize = entries.reduce((sum, e) => sum + e.file.size, 0);
  const totalPages = entries.reduce((sum, e) => sum + e.pageCount, 0);
  const downloadName = entries.length > 0
    ? entries[0].file.name.replace(/\.pdf$/i, "") + "-merged.pdf"
    : "merged.pdf";

  return (
    <ErrorBoundary fallbackMessage="The PDF merger encountered an error. Please refresh and try again.">
    <ToolLayout
      slug="merge-pdf"
      title="Merge PDF Files (Combine PDF)"
      description="Combine two or more PDF files into one. Drag the files into the order you want, then merge. Free, no signup, nothing uploaded."
      related={["split-pdf", "compress-pdf", "pdf-page-numbers"]}
      faqs={[
        { question: "Can I change the order before merging?", answer: "Yes. Drag the files in the list into any order. They are joined from top to bottom. The tool moves whole files, not single pages." },
        { question: "Will merging reduce the quality of my PDFs?", answer: "No. Pages are copied as they are, without being compressed again, so text stays selectable and images keep their quality." },
        { question: "Do fillable form fields survive merging?", answer: "In most cases, yes. The tool carries fillable fields and the values typed into them into the merged file. Open the result and check the fields, because unusual forms may not carry over fully." },
        { question: "Can I merge password-protected PDFs?", answer: "A PDF that needs a password to open must be unlocked first with PDF Unlock, using the password you know. A PDF that opens normally but has printing or editing restrictions can be merged as it is." },
        { question: "Is there a limit, and are my files uploaded?", answer: "Each PDF can be up to 100 MB. There is no fixed limit on the number of files, but very large jobs depend on the memory of your device. Everything runs in your browser, so the files are never uploaded. The tool is free with no signup, and the site is paid for by ads." },
      ]}
    >
      <div data-dropzone="true"
        onDragOver={(e) => { e.preventDefault(); if (dragIndex === null) setDragOver(true); }}
        onDragLeave={() => { if (dragIndex === null) setDragOver(false); }}
        onDrop={(e) => { e.preventDefault(); if (dragIndex === null) { setDragOver(false); handleFiles(e.dataTransfer.files); } }}
        onClick={() => {
          const input = document.createElement("input");
          input.type = "file"; input.accept = ".pdf"; input.multiple = true;
          input.onchange = () => handleFiles(input.files); input.click();
        }}
        style={{
          border: `2px dashed ${dragOver ? "var(--primary)" : "var(--card-border)"}`,
          borderRadius: "1rem", padding: "3rem 2rem", textAlign: "center",
          cursor: "pointer", background: dragOver ? "rgba(37,99,235,0.04)" : "var(--card-bg)", transition: "all 0.2s",
        }}
      >
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📎</div>
        <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>Drop PDF files here or click to browse</p>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "0.5rem" }}>Select two or more PDFs to combine</p>
        {notice && <p role="alert" style={{ color: "#dc2626", fontSize: "0.85rem", marginTop: "0.75rem", fontWeight: 600 }}>{notice}</p>}
      </div>

      {entries.length > 0 && (
        <div style={{ marginTop: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
              {entries.length} file{entries.length !== 1 ? "s" : ""}
              {totalPages > 0 && ` · ${totalPages} page${totalPages === 1 ? "" : "s"}`}
              {" · "}{formatSize(totalSize)} total
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const input = document.createElement("input");
                  input.type = "file"; input.accept = ".pdf"; input.multiple = true;
                  input.onchange = () => handleFiles(input.files); input.click();
                }}
                className="btn-secondary"
                style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem" }}
              >
                + Add More
              </button>
              <button
                onClick={() => {
                  entries.forEach((e) => { if (e.thumbnailUrl) URL.revokeObjectURL(e.thumbnailUrl); });
                  setEntries([]);
                }}
                className="btn-secondary"
                style={{ padding: "0.4rem 0.75rem", fontSize: "0.8rem", color: "#ef4444" }}
              >
                Clear All
              </button>
            </div>
          </div>

          <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
            Drag files to reorder. Files merge top to bottom.
          </p>

          {entries.map((entry, i) => (
            <div
              key={i}
              draggable
              onDragStart={() => handleDragStart(i)}
              onDragOver={(e) => handleDragOver(e, i)}
              onDrop={() => handleDrop(i)}
              onDragEnd={handleDragEnd}
              style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.6rem 0.75rem",
                background: dragOverIndex === i ? "rgba(37,99,235,0.06)" : "var(--card-bg)",
                border: dragOverIndex === i ? "2px dashed var(--primary)" : "1px solid var(--card-border)",
                borderRadius: "0.5rem", marginBottom: "0.5rem",
                cursor: "grab", opacity: dragIndex === i ? 0.5 : 1, transition: "all 0.15s",
              }}
            >
              <span style={{ color: "var(--muted)", fontSize: "1rem", cursor: "grab", userSelect: "none" }}>⠿</span>
              <div style={{
                width: "40px", height: "52px", borderRadius: "0.25rem", overflow: "hidden",
                border: "1px solid var(--card-border)", background: "#f8f8f8", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {entry.thumbnailUrl ? (
                  <img src={entry.thumbnailUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <span style={{ fontSize: "1.2rem" }}>📄</span>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.85rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {entry.file.name}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                  {formatSize(entry.file.size)}
                  {entry.pageCount > 0 && ` · ${entry.pageCount} page${entry.pageCount !== 1 ? "s" : ""}`}
                </div>
              </div>
              <span style={{
                fontSize: "0.75rem", fontWeight: 600, color: "var(--muted)", background: "var(--accent)",
                borderRadius: "50%", width: "24px", height: "24px",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>{i + 1}</span>
              <button onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: "1.1rem", padding: "0.25rem", flexShrink: 0 }}>
                ✕
              </button>
            </div>
          ))}

          <button onClick={merge} disabled={processing || entries.length < 2} className="btn-primary"
            style={{ marginTop: "1rem", width: "100%", padding: "0.85rem", fontSize: "1rem", fontWeight: 700 }}>
            {processing ? "Merging..." : entries.length < 2 ? "Add another PDF to merge" : `Merge ${entries.length} PDFs`}
          </button>
        </div>
      )}

      {resultUrl && (
        <div style={{ marginTop: "1.5rem", padding: "1.5rem", textAlign: "center", background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "0.75rem" }}>
          <p style={{ fontWeight: 600, marginBottom: "1rem", color: "#22c55e", fontSize: "1.1rem" }}>✓ PDFs merged successfully!</p>
          <a href={resultUrl} download={downloadName} className="btn-primary"
            style={{ padding: "0.75rem 2rem", fontSize: "1rem", textDecoration: "none", display: "inline-block" }}>
            Download Merged PDF
          </a>
        </div>
      )}

      <section style={{ marginTop: "3rem", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          How to merge PDF files
        </h2>
        <ol style={{ paddingLeft: "1.25rem", listStyle: "decimal" }}>
          <li style={{ marginBottom: "0.35rem" }}>Drop two or more PDFs on the box above, or click it to browse. The files open in your browser and are not uploaded.</li>
          <li style={{ marginBottom: "0.35rem" }}>Check the list. Each file shows a small preview of its first page, its size and its page count.</li>
          <li style={{ marginBottom: "0.35rem" }}>Drag the files into the order you want. They are joined from top to bottom.</li>
          <li style={{ marginBottom: "0.35rem" }}>Click Merge, then Download Merged PDF. The file is named after the first PDF in the list.</li>
        </ol>

        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--foreground)", margin: "1.75rem 0 0.5rem" }}>
          Good to know
        </h2>
        <p>The tool joins whole files. It does not reorder or remove single pages. To leave pages out, cut them first with <Link href="/split-pdf" style={{ color: "var(--primary)", textDecoration: "underline" }}>Split PDF</Link>, then merge the parts you need.</p>
        <p style={{ marginTop: "0.75rem" }}>Pages are copied without being compressed again, so the merged file is about as large as all the files together. If it is too big to upload or email, run it through <Link href="/compress-pdf" style={{ color: "var(--primary)", textDecoration: "underline" }}>Compress PDF</Link>. Bookmarks (the outline panel) from the original files are not carried into the merged PDF.</p>
        <p style={{ marginTop: "0.75rem" }}>The same file cannot be added twice. A PDF that needs a password to open will stop the merge with a message. Unlock it with <Link href="/pdf-unlock" style={{ color: "var(--primary)", textDecoration: "underline" }}>PDF Unlock</Link> first, using the password you know.</p>
        <p style={{ marginTop: "0.75rem" }}>Want the pages numbered after joining? Use <Link href="/pdf-page-numbers" style={{ color: "var(--primary)", textDecoration: "underline" }}>PDF Page Numbers</Link>. For a longer walk-through, read <Link href="/blog/how-to-merge-pdf-files-free" style={{ color: "var(--primary)", textDecoration: "underline" }}>how to merge PDF files into one</Link>.</p>
      </section>
    </ToolLayout>
    </ErrorBoundary>
  );
}
