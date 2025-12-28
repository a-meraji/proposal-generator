"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { ProposalData } from "@/types/proposal";
import { Download } from "lucide-react";
import { ProposalPDFDocument } from "./ProposalPDFDocument";
import { Button } from "@/components/ui/button";

interface PDFExportButtonProps {
  proposal: ProposalData;
}

export function PDFExportButton({ proposal }: PDFExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const sanitizeFileName = (title: string) => {
    return title
      .replace(/\s+/g, "-")
      .replace(/[^\u0600-\u06FF\w\-]/g, "")
      .substring(0, 50);
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Register Vazir font before generating PDF
      const { registerVazirFont } = await import('@/lib/pdf/fonts');
      registerVazirFont();
      
      const blob = await pdf(<ProposalPDFDocument proposal={proposal} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `proposal-${sanitizeFileName(proposal.projectInfo.title)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error exporting PDF:", error);
      alert("خطا در تولید PDF. لطفا دوباره تلاش کنید.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      onClick={handleExportPDF}
      disabled={isExporting}
      className="bg-iconic hover:bg-iconic-hover"
    >
      <Download className="h-4 w-4 ml-2" />
      {isExporting ? "در حال تولید..." : "دانلود PDF"}
    </Button>
  );
}
