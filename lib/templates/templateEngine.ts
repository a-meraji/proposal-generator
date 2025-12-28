import { ProposalData } from "@/types/proposal";
import { ProposalFormInput } from "@/lib/schemas/proposalSchema";

export function convertFormToProposal(formData: ProposalFormInput): ProposalData {
  return {
    projectInfo: formData.projectInfo,
    features: formData.features,
    timeline: formData.timeline,
    specialFeatures: formData.specialFeatures || [],
    paymentPlan: formData.paymentPlan,
    deliverables: formData.deliverables,
  };
}

export function generateProposalTitle(projectInfo: ProposalData["projectInfo"]): string {
  return projectInfo.title || "پروپوزال";
}

export function formatProposalText(proposal: ProposalData): string {
  // This function can be extended to format the proposal text
  // For now, we'll just return a simple format
  return JSON.stringify(proposal, null, 2);
}

