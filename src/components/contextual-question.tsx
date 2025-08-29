
'useclient';

import { useChatStore } from '@/hooks/use-chat-store';
import { Button } from './ui/button';
import { MessageSquarePlus } from 'lucide-react';

interface ContextualQuestionProps {
  question: string;
}

const ContextualQuestion: React.FC<ContextualQuestionProps> = ({
  question,
}) => {
  const { setIsOpen, setPrompt } = useChatStore();

  const handleClick = () => {
    setPrompt(question);
    setIsOpen(true);
  };

  return (
    <div className="absolute bottom-8 right-8 z-10 hidden lg:block">
      <Button
        variant="outline"
        className="rounded-full shadow-lg bg-white/80 backdrop-blur-sm hover:bg-white text-sm h-auto py-3 px-5 group"
        onClick={handleClick}
      >
        <MessageSquarePlus className="mr-2 h-4 w-4 text-primary transition-transform group-hover:scale-110" />
        {question}
      </Button>
    </div>
  );
};

export default ContextualQuestion;
