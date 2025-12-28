"use client";

import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

interface TimelineFieldsProps {
  form: UseFormReturn<ProposalFormInput>;
}

export function TimelineFields({ form }: TimelineFieldsProps) {
  const timeline = form.watch("timeline") || [];

  const addPhase = () => {
    const currentTimeline = form.getValues("timeline") || [];
    form.setValue("timeline", [
      ...currentTimeline,
      { id: Date.now().toString(), name: "", description: "", duration: "" },
    ]);
  };

  const removePhase = (index: number) => {
    const currentTimeline = form.getValues("timeline") || [];
    form.setValue(
      "timeline",
      currentTimeline.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-4">
      {timeline.map((phase, index) => (
        <Card key={phase.id} className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>فاز {index + 1}</Label>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removePhase(index)}
                disabled={timeline.length <= 1}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>

            <div>
              <Label>نام فاز</Label>
              <Input
                {...form.register(`timeline.${index}.name` as const)}
                placeholder="مثال: فاز ۱"
                className="mt-2"
              />
            </div>

            <div>
              <Label>توضیحات</Label>
              <Textarea
                {...form.register(`timeline.${index}.description` as const)}
                placeholder="توضیحات کامل فاز..."
                className="mt-2 min-h-[100px]"
              />
            </div>

            <div>
              <Label>مدت زمان</Label>
              <Input
                {...form.register(`timeline.${index}.duration` as const)}
                placeholder="مثال: ۲ هفته"
                className="mt-2"
              />
            </div>
          </div>
        </Card>
      ))}

      <Button type="button" variant="outline" onClick={addPhase} className="w-full">
        <Plus className="h-4 w-4 ml-2" />
        افزودن فاز
      </Button>
    </div>
  );
}

