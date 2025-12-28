export interface ProjectInfo {
  title: string;
  client?: string;
  description: string;
  goals: string[];
}

export interface Feature {
  id: string;
  title: string;
  items: string[];
}

export interface TimelinePhase {
  id: string;
  name: string;
  description: string;
  duration: string;
}

export interface PaymentStage {
  id: string;
  label: string;
  timing: string;
  amount: string;
}

export interface PaymentPlan {
  totalAmount: string;
  currency: string;
  stages: PaymentStage[];
}

export interface SpecialFeature {
  id: string;
  title: string;
  items: string[];
}

export interface Deliverable {
  id: string;
  text: string;
}

export interface ProposalData {
  projectInfo: ProjectInfo;
  features: Feature[];
  timeline: TimelinePhase[];
  specialFeatures: SpecialFeature[];
  paymentPlan: PaymentPlan;
  deliverables: Deliverable[];
}

export interface ProposalFormData extends ProposalData {
  // Form might have additional fields for UI state
}

