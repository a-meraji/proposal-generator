"use client";

import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

interface PaymentFieldsProps {
  form: UseFormReturn<ProposalFormInput>;
}

export function PaymentFields({ form }: PaymentFieldsProps) {
  const stages = form.watch("paymentPlan.stages") || [];

  const addStage = () => {
    const currentStages = form.getValues("paymentPlan.stages") || [];
    form.setValue("paymentPlan.stages", [
      ...currentStages,
      { id: Date.now().toString(), label: "", timing: "", amount: "" },
    ]);
  };

  const removeStage = (index: number) => {
    const currentStages = form.getValues("paymentPlan.stages") || [];
    form.setValue(
      "paymentPlan.stages",
      currentStages.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="totalAmount">مبلغ کل *</Label>
          <Input
            id="totalAmount"
            {...form.register("paymentPlan.totalAmount")}
            placeholder="مثال: ۲۰ میلیون تومان"
            className="mt-2"
          />
          {form.formState.errors.paymentPlan?.totalAmount && (
            <p className="text-sm text-red-500 mt-1">
              {form.formState.errors.paymentPlan.totalAmount.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="currency">واحد پول *</Label>
          <Input
            id="currency"
            {...form.register("paymentPlan.currency")}
            placeholder="مثال: تومان یا یورو"
            className="mt-2"
          />
          {form.formState.errors.paymentPlan?.currency && (
            <p className="text-sm text-red-500 mt-1">
              {form.formState.errors.paymentPlan.currency.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label>مراحل پرداخت *</Label>
        <div className="space-y-4 mt-2">
          {stages.map((stage, index) => (
            <Card key={stage.id} className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>مرحله {index + 1}</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeStage(index)}
                    disabled={stages.length <= 1}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>

                <div>
                  <Label>برچسب مرحله</Label>
                  <Input
                    {...form.register(`paymentPlan.stages.${index}.label` as const)}
                    placeholder="مثال: پرداخت اول (پیش‌پرداخت)"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>زمان پرداخت</Label>
                  <Input
                    {...form.register(`paymentPlan.stages.${index}.timing` as const)}
                    placeholder="مثال: شروع پروژه"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>مبلغ</Label>
                  <Input
                    {...form.register(`paymentPlan.stages.${index}.amount` as const)}
                    placeholder="مثال: ۱۰ میلیون تومان"
                    className="mt-2"
                  />
                </div>
              </div>
            </Card>
          ))}
          <Button type="button" variant="outline" onClick={addStage} className="w-full">
            <Plus className="h-4 w-4 ml-2" />
            افزودن مرحله پرداخت
          </Button>
        </div>
        {form.formState.errors.paymentPlan?.stages && (
          <p className="text-sm text-red-500 mt-1">
            {form.formState.errors.paymentPlan.stages.message}
          </p>
        )}
      </div>
    </div>
  );
}

