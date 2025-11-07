import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MessageBubbleProps {
  message: string;
  isAI: boolean;
  onReplay?: () => void;
}

export default function MessageBubble({ message, isAI, onReplay }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isAI ? "justify-start" : "justify-end"} mb-4`}
    >
      <div className={`flex items-start gap-2 max-w-[80%]`}>
        {isAI && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
            AI
          </div>
        )}
        <div className="flex flex-col gap-2">
          <div
            className={`px-4 py-3 rounded-2xl ${
              isAI
                ? "bg-muted text-foreground"
                : "bg-primary text-primary-foreground"
            }`}
          >
            <p className="text-base leading-relaxed">{message}</p>
          </div>
          {isAI && onReplay && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReplay}
              className="self-start"
              data-testid="button-replay-message"
            >
              <Volume2 className="w-4 h-4 mr-1" />
              Replay
            </Button>
          )}
        </div>
        {!isAI && (
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-medium">
            You
          </div>
        )}
      </div>
    </motion.div>
  );
}
