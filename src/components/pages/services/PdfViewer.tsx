"use client";

import { useEffect, useRef, useState } from "react";

export function PdfViewer({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function renderPdf() {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const pdf = await pdfjsLib.getDocument({ url }).promise;
      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        if (cancelled || !containerRef.current) return;

        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) continue;

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "w-full h-auto block";

        containerRef.current.appendChild(canvas);

        await page.render({
          canvasContext: context,
          canvas,
          viewport,
        }).promise;
      }

      if (!cancelled) {
        setLoading(false);
      }
    }

    renderPdf().catch((err) => {
      console.error("Failed to render PDF:", err);
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div className="w-full">
      {loading && (
        <div className="py-20 text-center text-sm text-[#1F3D35]">
          Loading Signature Packages...
        </div>
      )}
      <div ref={containerRef} className="w-full flex flex-col" />
    </div>
  );
}
