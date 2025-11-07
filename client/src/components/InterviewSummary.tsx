import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";

interface InterviewSummaryProps {
  summary: string;
  onClose: () => void;
  onRestart: () => void;
}

export default function InterviewSummary({
  summary,
  onClose,
  onRestart,
}: InterviewSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-card-border rounded-3xl p-8 max-w-2xl w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="modal-interview-summary"
      >
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h2 className="text-3xl font-semibold text-center mb-4">
          Interview Complete
        </h2>
        <div className="bg-muted rounded-2xl p-6 mb-6">
          <h3 className="font-medium mb-3 text-lg">Performance Summary</h3>
          <p className="text-foreground leading-relaxed whitespace-pre-line">
            {summary}
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-close-summary"
          >
            Close
          </Button>
          <Button onClick={onRestart} data-testid="button-restart-interview">
            Start New Interview
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
