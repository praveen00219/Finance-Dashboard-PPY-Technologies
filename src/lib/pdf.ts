"use client";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function exportElementToPdf(elementId: string, filename = "dashboard.pdf") {
  const node = document.getElementById(elementId);
  if (!node) return;

  const canvas = await html2canvas(node, {
    scale: 2,
    backgroundColor: getComputedStyle(document.body).backgroundColor,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  const y = Math.max(0, (pageHeight - imgHeight) / 2);
  pdf.addImage(imgData, "PNG", 0, y, imgWidth, imgHeight);
  pdf.save(filename);
}

