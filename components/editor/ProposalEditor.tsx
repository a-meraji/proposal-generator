"use client";

import { useEffect } from "react";
import { ProposalData } from "@/types/proposal";
import { useProposalStore } from "@/lib/store/proposalStore";
import { convertFormToProposal } from "@/lib/templates/templateEngine";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProposalPreview } from "./ProposalPreview";
import { PDFExportButton } from "../pdf/PDFExportButton";

export function ProposalEditor() {
  const router = useRouter();
  const { proposal, setProposal } = useProposalStore();

  useEffect(() => {
    // Load proposal from localStorage
    const storedData = localStorage.getItem("proposalData");
    if (storedData) {
      try {
        const formData = JSON.parse(storedData) as ProposalFormInput;
        const proposalData = convertFormToProposal(formData);
        setProposal(proposalData);
      } catch (error) {
        console.error("Error loading proposal:", error);
        router.push("/form");
      }
    } else {
      router.push("/form");
    }
  }, [setProposal, router]);

  const handleSave = () => {
    if (proposal) {
      // Save to localStorage
      localStorage.setItem("proposalData", JSON.stringify(proposal));
      alert("پروپوزال ذخیره شد");
    }
  };

  if (!proposal) {
    return (
      <div className="min-h-screen bg-light-peach flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-peach">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-iconic mb-2">
              ویرایشگر پروپوزال
            </h1>
            <p className="text-brown-text">{proposal.projectInfo.title}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSave}>
              <Save className="h-4 w-4 ml-2" />
              ذخیره
            </Button>
            <PDFExportButton proposal={proposal} />
            <Button variant="outline" onClick={() => router.push("/form")}>
              بازگشت به فرم
              <ArrowRight className="h-4 w-4 mr-2" />
            </Button>
          </div>
        </div>

        <Tabs defaultValue="preview" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="preview">پیش‌نمایش</TabsTrigger>
            <TabsTrigger value="source">متن اصلی</TabsTrigger>
          </TabsList>
          <TabsContent value="preview" className="mt-6">
            <ProposalPreview proposal={proposal} />
          </TabsContent>
          <TabsContent value="source" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>متن پروپوزال (JSON)</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
                  {JSON.stringify(proposal, null, 2)}
                </pre>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
