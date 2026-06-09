import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AssessmentResult } from '@/lib/types';

interface AssessmentStore {
  history: AssessmentResult[];
  currentAssessment: AssessmentResult | null;
  addAssessment: (assessment: AssessmentResult) => void;
  setCurrentAssessment: (assessment: AssessmentResult) => void;
  clearHistory: () => void;
}

export const useAssessmentStore = create<AssessmentStore>()(
  persist(
    (set) => ({
      history: [],
      currentAssessment: null,
      addAssessment: (assessment) => set((state) => ({ 
        history: [assessment, ...state.history],
        currentAssessment: assessment
      })),
      setCurrentAssessment: (assessment) => set({ currentAssessment: assessment }),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'privacy-xray-storage',
    }
  )
);
