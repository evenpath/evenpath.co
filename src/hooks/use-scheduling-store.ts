import { create } from 'zustand';

type SchedulingState = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export const useSchedulingStore = create<SchedulingState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
}));
