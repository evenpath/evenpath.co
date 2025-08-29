
import { create } from 'zustand';

type ChatState = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  input: string;
  setInput: (input: string) => void;
  prompt: string | null;
  setPrompt: (prompt: string | null) => void;
  activeContextualQuestion: string | null;
  setActiveContextualQuestion: (question: string | null) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  input: '',
  setInput: (input) => set({ input }),
  prompt: null,
  setPrompt: (prompt) => set({ prompt }),
  activeContextualQuestion: null,
  setActiveContextualQuestion: (question) => set(state => {
    // Only update if the question is different to prevent loops
    if (state.activeContextualQuestion === question) {
        return {};
    }
    return { activeContextualQuestion: question };
  }),
}));

    