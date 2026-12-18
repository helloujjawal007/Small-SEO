"use client";

import { useState } from "react";
import { Download, FileUp, Loader2 } from "lucide-react";
import { PDFDocument, degrees } from "pdf-lib";

function triggerPdfDownload(bytes: Uint8Array, filename: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function MergePdfTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [doneMsg, setDoneMsg] = useState("");

  async function handleMerge() {
    if (files.length < 2) {
      setError("Please select at least 2 PDF files to merge.");
      return;
    }
    setBusy(true);
    setError("");
    setDoneMsg("");
    try {
      const merged = await PDFDocument.create();
      for (const file of files) {
        const buf = await file.arrayBuffer();
        const pdf = await PDFDocument.load(buf);
        const copied = await merged.copyPages(pdf, pdf.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const out = await merged.save();
      triggerPdfDownload(out, "merged.pdf");
      setDoneMsg(
        `Merged ${files.length} PDFs (${merged.getPageCount()} pages total).`
      );
    } catch {
      setError(
        "Failed to merge PDFs. Ensure none of the files are password-protected."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-blue-500">
        <FileUp className="h-8 w-8 text-blue-600" />
        <span className="mt-2 text-sm font-semibold text-slate-900">
          Select 2 or more PDF files
        </span>
        <span className="mt-1 text-xs text-slate-500">
          Merged 100% locally in your browser
        </span>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={(e) => {
            setFiles(Array.from(e.target.files ?? []));
            setError("");
            setDoneMsg("");
          }}
          className="hidden"
        />
      </label>

      {files.length > 0 ? (
        <ul className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          {files.map((f, idx) => (
            <li key={`${f.name}-${idx}`} className="flex justify-between">
              <span className="font-medium text-slate-800">
                {idx + 1}. {f.name}
              </span>
              <span className="text-slate-500">
                {(f.size / 1024).toFixed(1)} KB
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}
      {doneMsg ? (
        <p className="rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-700">
          {doneMsg}
        </p>
      ) : null}

      <button
        type="button"
        disabled={busy || files.length < 2}
        onClick={handleMerge}
        className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Merge PDFs &amp; Download
      </button>
    </div>
  );
}

export function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [fromPage, setFromPage] = useState(1);
  const [toPage, setToPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setError("");
    try {
      const pdf = await PDFDocument.load(await f.arrayBuffer());
      const count = pdf.getPageCount();
      setFile(f);
      setPageCount(count);
      setFromPage(1);
      setToPage(count);
    } catch {
      setError("Could not read PDF file.");
    }
  }

  async function handleExtract() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const src = await PDFDocument.load(await file.arrayBuffer());
      const start = Math.max(1, Math.min(fromPage, pageCount));
      const end = Math.max(start, Math.min(toPage, pageCount));
      const indices = Array.from(
        { length: end - start + 1 },
        (_, i) => start - 1 + i
      );
      const outDoc = await PDFDocument.create();
      const pages = await outDoc.copyPages(src, indices);
      pages.forEach((p) => outDoc.addPage(p));
      const bytes = await outDoc.save();
      triggerPdfDownload(bytes, `extracted-p${start}-to-${end}.pdf`);
    } catch {
      setError("Failed to extract pages.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-blue-500">
        <FileUp className="h-8 w-8 text-blue-600" />
        <span className="mt-2 text-sm font-semibold text-slate-900">
          {file ? `${file.name} (${pageCount} pages)` : "Choose a PDF file"}
        </span>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFile}
          className="hidden"
        />
      </label>

      {file ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pdf-from"
              className="text-xs font-semibold text-slate-700"
            >
              From Page (1–{pageCount})
            </label>
            <input
              id="pdf-from"
              type="number"
              min={1}
              max={pageCount}
              value={fromPage}
              onChange={(e) => setFromPage(Number(e.target.value) || 1)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="pdf-to"
              className="text-xs font-semibold text-slate-700"
            >
              To Page (1–{pageCount})
            </label>
            <input
              id="pdf-to"
              type="number"
              min={1}
              max={pageCount}
              value={toPage}
              onChange={(e) => setToPage(Number(e.target.value) || 1)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      ) : null}

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      <button
        type="button"
        disabled={busy || !file}
        onClick={handleExtract}
        className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Split &amp; Download PDF
      </button>
    </div>
  );
}

export function RotatePdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleRotate() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const pdf = await PDFDocument.load(await file.arrayBuffer());
      for (const page of pdf.getPages()) {
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + angle) % 360));
      }
      const bytes = await pdf.save();
      triggerPdfDownload(bytes, `rotated-${angle}-${file.name}`);
    } catch {
      setError("Failed to rotate PDF.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition hover:border-blue-500">
        <FileUp className="h-8 w-8 text-blue-600" />
        <span className="mt-2 text-sm font-semibold text-slate-900">
          {file ? file.name : "Choose a PDF file to rotate"}
        </span>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setError("");
          }}
          className="hidden"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        {([90, 180, 270] as const).map((deg) => (
          <button
            key={deg}
            type="button"
            onClick={() => setAngle(deg)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${
              angle === deg
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Rotate {deg}° Clockwise
          </button>
        ))}
      </div>

      {error ? (
        <p className="rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
          {error}
        </p>
      ) : null}

      <button
        type="button"
        disabled={busy || !file}
        onClick={handleRotate}
        className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Rotate &amp; Download PDF
      </button>
    </div>
  );
}
