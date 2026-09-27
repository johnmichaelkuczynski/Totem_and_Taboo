import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { AIModel } from "@shared/schema";

interface ModelSelectorProps {
  selectedModel: AIModel;
  onModelChange: (model: AIModel) => void;
}

const modelOptions = [
  { value: "deepseek", label: "DeepSeek" },
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic" },
  { value: "perplexity", label: "Perplexity" },
] as const;

export default function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2 min-w-0">
      <Label className="hidden sm:inline text-sm font-medium text-muted-foreground font-inter whitespace-nowrap">
        AI Model:
      </Label>
      <Select value={selectedModel} onValueChange={onModelChange}>
        <SelectTrigger className="w-28 sm:w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {modelOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
