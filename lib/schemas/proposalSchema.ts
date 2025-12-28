import { z } from "zod";

export const featureSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "عنوان الزامی است"),
  items: z.array(z.string().min(1, "آیتم نمی‌تواند خالی باشد")).min(1, "حداقل یک آیتم لازم است"),
});

export const timelinePhaseSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "نام فاز الزامی است"),
  description: z.string().min(1, "توضیحات الزامی است"),
  duration: z.string().min(1, "مدت زمان الزامی است"),
});

export const paymentStageSchema = z.object({
  id: z.string(),
  label: z.string().min(1, "برچسب الزامی است"),
  timing: z.string().min(1, "زمان پرداخت الزامی است"),
  amount: z.string().min(1, "مبلغ الزامی است"),
});

export const specialFeatureSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "عنوان الزامی است"),
  items: z.array(z.string().min(1, "آیتم نمی‌تواند خالی باشد")).min(1, "حداقل یک آیتم لازم است"),
});

export const deliverableSchema = z.object({
  id: z.string(),
  text: z.string().min(1, "متن تحویلی الزامی است"),
});

export const proposalFormSchema = z.object({
  projectInfo: z.object({
    title: z.string().min(1, "عنوان پروژه الزامی است"),
    client: z.string().optional(),
    description: z.string().min(1, "توضیحات پروژه الزامی است"),
    goals: z.array(z.string().min(1, "هدف نمی‌تواند خالی باشد")).min(1, "حداقل یک هدف لازم است"),
  }),
  features: z.array(featureSchema).min(1, "حداقل یک ویژگی لازم است"),
  timeline: z.array(timelinePhaseSchema).min(1, "حداقل یک فاز لازم است"),
  specialFeatures: z.array(specialFeatureSchema).optional(),
  paymentPlan: z.object({
    totalAmount: z.string().min(1, "مبلغ کل الزامی است"),
    currency: z.string().min(1, "واحد پول الزامی است"),
    stages: z.array(paymentStageSchema).min(1, "حداقل یک مرحله پرداخت لازم است"),
  }),
  deliverables: z.array(deliverableSchema).min(1, "حداقل یک مورد تحویلی لازم است"),
});

export type ProposalFormInput = z.infer<typeof proposalFormSchema>;

