import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";

interface MathToggleProps {
  mathMode: boolean;
  onToggle: (enabled: boolean) => void;
}

export default function MathToggle({ mathMode, onToggle }: MathToggleProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2 bg-card/50 border border-border rounded-lg px-2 sm:px-3 py-2">
      <Calculator className="w-4 h-4 text-muted-foreground shrink-0" />
      <Label htmlFor="math-mode" className="text-sm font-medium cursor-pointer whitespace-nowrap">
        <span className="sm:hidden">Math</span><span className="hidden sm:inline">Math Perfection Mode</span>
      </Label>
      <Switch
        id="math-mode"
        checked={mathMode}
        onCheckedChange={onToggle}
        className="shrink-0"
      />
    </div>
  );
}