"use client";

import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, X, Trash2 } from "lucide-react";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

interface FeaturesFieldsProps {
  form: UseFormReturn<ProposalFormInput>;
}

export function FeaturesFields({ form }: FeaturesFieldsProps) {
  const features = form.watch("features") || [];

  const addFeature = () => {
    const currentFeatures = form.getValues("features") || [];
    form.setValue("features", [
      ...currentFeatures,
      { id: Date.now().toString(), title: "", items: [""] },
    ]);
  };

  const removeFeature = (index: number) => {
    const currentFeatures = form.getValues("features") || [];
    form.setValue(
      "features",
      currentFeatures.filter((_, i) => i !== index)
    );
  };

  const addFeatureItem = (featureIndex: number) => {
    const currentFeatures = form.getValues("features") || [];
    const feature = currentFeatures[featureIndex];
    if (feature) {
      feature.items = [...(feature.items || []), ""];
      form.setValue("features", [...currentFeatures]);
    }
  };

  const removeFeatureItem = (featureIndex: number, itemIndex: number) => {
    const currentFeatures = form.getValues("features") || [];
    const feature = currentFeatures[featureIndex];
    if (feature && feature.items.length > 1) {
      feature.items = feature.items.filter((_, i) => i !== itemIndex);
      form.setValue("features", [...currentFeatures]);
    }
  };

  return (
    <div className="space-y-4">
      {features.map((feature, featureIndex) => (
        <Card key={feature.id} className="p-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>ویژگی {featureIndex + 1}</Label>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeFeature(featureIndex)}
                disabled={features.length <= 1}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>

            <div>
              <Label>عنوان ویژگی</Label>
              <Input
                {...form.register(`features.${featureIndex}.title` as const)}
                placeholder="مثال: دریافت Webhook از حسابفا"
                className="mt-2"
              />
            </div>

            <div>
              <Label>آیتم‌های ویژگی</Label>
              <div className="space-y-2 mt-2">
                {feature.items?.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex gap-2">
                    <Textarea
                      {...form.register(
                        `features.${featureIndex}.items.${itemIndex}` as const
                      )}
                      placeholder={`آیتم ${itemIndex + 1}`}
                      className="min-h-[60px]"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeFeatureItem(featureIndex, itemIndex)}
                      disabled={(feature.items?.length || 0) <= 1}
                      className="self-start"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addFeatureItem(featureIndex)}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 ml-2" />
                  افزودن آیتم
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}

      <Button type="button" variant="outline" onClick={addFeature} className="w-full">
        <Plus className="h-4 w-4 ml-2" />
        افزودن ویژگی
      </Button>
    </div>
  );
}

