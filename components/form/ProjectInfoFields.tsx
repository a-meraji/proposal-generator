"use client";

import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

interface ProjectInfoFieldsProps {
  form: UseFormReturn<ProposalFormInput>;
}

export function ProjectInfoFields({ form }: ProjectInfoFieldsProps) {
  const goals = form.watch("projectInfo.goals") || [];

  const addGoal = () => {
    const currentGoals = form.getValues("projectInfo.goals") || [];
    form.setValue("projectInfo.goals", [...currentGoals, ""]);
  };

  const removeGoal = (index: number) => {
    const currentGoals = form.getValues("projectInfo.goals") || [];
    form.setValue(
      "projectInfo.goals",
      currentGoals.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="title">عنوان پروژه *</Label>
        <Input
          id="title"
          {...form.register("projectInfo.title")}
          placeholder="مثال: پروپوزال سیستم مدیریت مالی"
          className="mt-2"
        />
        {form.formState.errors.projectInfo?.title && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.projectInfo.title.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="client">کارفرما (اختیاری)</Label>
        <Input
          id="client"
          {...form.register("projectInfo.client")}
          placeholder="مثال: شرکت کیفت"
          className="mt-2"
        />
      </div>

      <div>
        <Label htmlFor="description">توضیحات پروژه *</Label>
        <Textarea
          id="description"
          {...form.register("projectInfo.description")}
          placeholder="توضیحات کامل پروژه..."
          className="mt-2 min-h-[120px]"
        />
        {form.formState.errors.projectInfo?.description && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.projectInfo.description.message}
          </p>
        )}
      </div>

      <div>
        <Label>اهداف پروژه *</Label>
        <div className="space-y-2 mt-2">
          {goals.map((goal, index) => (
            <div key={index} className="flex gap-2">
              <Input
                {...form.register(`projectInfo.goals.${index}` as const)}
                placeholder={`هدف ${index + 1}`}
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => removeGoal(index)}
                disabled={goals.length <= 1}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addGoal} className="w-full">
            <Plus className="h-4 w-4 ml-2" />
            افزودن هدف
          </Button>
        </div>
        {form.formState.errors.projectInfo?.goals && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.projectInfo.goals.message}
          </p>
        )}
      </div>
    </div>
  );
}

