import { create } from "zustand";
import { ProposalData } from "@/types/proposal";

interface ProposalStore {
  proposal: ProposalData | null;
  setProposal: (proposal: ProposalData) => void;
  clearProposal: () => void;
}

export const useProposalStore = create<ProposalStore>((set) => ({
  proposal: null,
  setProposal: (proposal) => set({ proposal }),
  clearProposal: () => set({ proposal: null }),
}));

