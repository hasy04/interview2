import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

interface HeaderProps {
  onRestart?: () => void;
  showRestart?: boolean;
}

export default function Header({ onRestart, showRestart = false }: HeaderProps) {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold">AI Mock Interview</h1>
      {showRestart && onRestart && (
        <Button
          variant="ghost"
          onClick={onRestart}
          data-testid="button-restart-header"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Restart Interview
        </Button>
      )}
    </header>
  );
}
