'use client';

import { useChatStore } from '@/hooks/use-chat-store';
import { useEffect, useRef } from 'react';

interface SectionObserverProps {
  sectionId: string;
  question: string;
  children: React.ReactNode;
}

const SectionObserver: React.FC<SectionObserverProps> = ({
  sectionId,
  question,
  children,
}) => {
  const { setActiveContextualQuestion } = useChatStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveContextualQuestion(question);
        } else {
            // When scrolling out, check if the current active question is this one
            // If so, set it to null. This prevents overwriting if another section becomes active.
            if (useChatStore.getState().activeContextualQuestion === question) {
                setActiveContextualQuestion(null);
            }
        }
      },
      {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Trigger when the middle of the viewport hits the section
        threshold: 0,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [question, setActiveContextualQuestion]);

  return <div ref={ref} id={sectionId}>{children}</div>;
};

export default SectionObserver;
