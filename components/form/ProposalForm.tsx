"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { proposalFormSchema, ProposalFormInput } from "@/lib/schemas/proposalSchema";
import { ProjectInfoFields } from "./ProjectInfoFields";
import { FeaturesFields } from "./FeaturesFields";
import { TimelineFields } from "./TimelineFields";
import { PaymentFields } from "./PaymentFields";
import { DeliverablesFields } from "./DeliverablesFields";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const getEmptyDefaultValues = (): ProposalFormInput => ({
  projectInfo: {
    title: "",
    client: "",
    description: "",
    goals: [""],
  },
  features: [{ id: Date.now().toString(), title: "", items: [""] }],
  timeline: [{ id: Date.now().toString(), name: "", description: "", duration: "" }],
  specialFeatures: [],
  paymentPlan: {
    totalAmount: "",
    currency: "تومان",
    stages: [{ id: Date.now().toString(), label: "", timing: "", amount: "" }],
  },
  deliverables: [{ id: Date.now().toString(), text: "" }],
});

export function ProposalForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ProposalFormInput>({
    resolver: zodResolver(proposalFormSchema),
    defaultValues: getEmptyDefaultValues(),
  });

  // Load saved data when component mounts
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedData = localStorage.getItem("proposalData");
      if (storedData) {
        try {
          const parsed = JSON.parse(storedData) as ProposalFormInput;
          // Validate that we have all required fields
          if (
            parsed.projectInfo &&
            parsed.features &&
            parsed.timeline &&
            parsed.paymentPlan &&
            parsed.deliverables
          ) {
            form.reset(parsed);
          }
        } catch (error) {
          console.error("Error loading stored proposal data:", error);
        }
      }
    }
  }, [form]);

  const onSubmit = async (data: ProposalFormInput) => {
    setIsSubmitting(true);
    try {
      // Store in localStorage for the editor
      localStorage.setItem("proposalData", JSON.stringify(data));
      // Navigate to editor
      router.push("/editor");
    } catch (error) {
      console.error("Error saving proposal:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-iconic text-2xl">اطلاعات پروژه</CardTitle>
        </CardHeader>
        <CardContent>
          <ProjectInfoFields form={form} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-iconic text-2xl">امکانات سیستم</CardTitle>
        </CardHeader>
        <CardContent>
          <FeaturesFields form={form} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-iconic text-2xl">زمان‌بندی پروژه</CardTitle>
        </CardHeader>
        <CardContent>
          <TimelineFields form={form} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-iconic text-2xl">هزینه پروژه</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentFields form={form} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-iconic text-2xl">تحویلی‌های پروژه</CardTitle>
        </CardHeader>
        <CardContent>
          <DeliverablesFields form={form} />
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          لغو
        </Button>
        <Button type="submit" disabled={isSubmitting} className="bg-iconic hover:bg-iconic-hover">
          {isSubmitting ? "در حال ذخیره..." : "ادامه به ویرایشگر"}
        </Button>
      </div>
    </form>
  );
}

