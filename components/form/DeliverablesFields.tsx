"use client";

import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

interface DeliverablesFieldsProps {
  form: UseFormReturn<ProposalFormInput>;
}

export function DeliverablesFields({ form }: DeliverablesFieldsProps) {
  const deliverables = form.watch("deliverables") || [];

  const addDeliverable = () => {
    const currentDeliverables = form.getValues("deliverables") || [];
    form.setValue("deliverables", [
      ...currentDeliverables,
      { id: Date.now().toString(), text: "" },
    ]);
  };

  const removeDeliverable = (index: number) => {
    const currentDeliverables = form.getValues("deliverables") || [];
    form.setValue(
      "deliverables",
      currentDeliverables.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-2">
      {deliverables.map((deliverable, index) => (
        <div key={deliverable.id} className="flex gap-2">
          <Input
            {...form.register(`deliverables.${index}.text` as const)}
            placeholder={`مورد تحویلی ${index + 1}`}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => removeDeliverable(index)}
            disabled={deliverables.length <= 1}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" onClick={addDeliverable} className="w-full">
        <Plus className="h-4 w-4 ml-2" />
        افزودن مورد تحویلی
      </Button>
      {form.formState.errors.deliverables && (
        <p className="text-sm text-red-500 mt-1">
          {form.formState.errors.deliverables.message}
        </p>
      )}
    </div>
  );
}

