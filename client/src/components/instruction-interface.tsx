import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, ChevronDown, ChevronUp } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import VoiceRecorder from "@/components/voice-recorder";
import { usePanelResize } from "@/hooks/use-panel-resize";
import type { AIModel } from "@shared/schema";

interface InstructionInterfaceProps {
  selectedModel: AIModel;
  mathMode?: boolean;
  initialQuestion?: string;
  onQuestionProcessed?: () => void;
}

export default function InstructionInterface({ selectedModel, mathMode = true, initialQuestion, onQuestionProcessed }: InstructionInterfaceProps) {
  const [instruction, setInstruction] = useState("");
  const [response, setResponse] = useState("");
  const [showResponse, setShowResponse] = useState(false);
  const [minimized, setMinimized] = useState(true);
  const resize = usePanelResize(260, 160, () => window.innerHeight - 80, "height", -1);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Auto-fill with highlighted text question
  useEffect(() => {
    if (initialQuestion) {
      setInstruction(initialQuestion);
      if (onQuestionProcessed) {
        onQuestionProcessed();
      }
    }
  }, [initialQuestion, onQuestionProcessed]);

  const instructionMutation = useMutation({
    mutationFn: async (data: { instruction: string; model: AIModel }) => {
      const response = await apiRequest("/api/instruction", {
        method: "POST",
        body: JSON.stringify(data)
      });
      return response.json();
    },
    onSuccess: async (data) => {
      // Show the response directly in the instruction interface
      setResponse(data.response);
      setShowResponse(true);
      setInstruction("");
      
      toast({
        title: "Response Ready",
        description: "Your AI response is displayed below",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!instruction.trim()) return;
    
    instructionMutation.mutate({
      instruction: instruction.trim(),
      model: selectedModel,
    });
  };

  return (
    <section className="bg-card border-t border-border fixed bottom-0 left-0 right-0 z-40 shadow-lg flex flex-col" style={{ height: minimized ? 42 : `min(${resize.size}px, calc(100vh - 80px))` }} aria-label="AI instruction panel">
      {!minimized && (
        <div {...resize} role="separator" aria-label="Resize instruction panel" aria-orientation="horizontal" aria-valuemin={160} aria-valuenow={resize.size} tabIndex={0} title="Drag to resize instructions" className="absolute -top-1 left-0 right-0 h-2 cursor-row-resize touch-none bg-border/50 hover:bg-primary/50 focus:bg-primary/50 z-10" />
      )}
      <div className="flex items-center justify-between px-4 h-[42px] shrink-0 bg-muted">
        <h2 className="font-inter font-semibold text-sm text-foreground">AI Instructions</h2>
        <Button variant="ghost" size="sm" onClick={() => setMinimized(value => !value)} aria-label={minimized ? "Restore instructions" : "Minimize instructions"}>
          {minimized ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
          {minimized ? "Restore" : "Minimize"}
        </Button>
      </div>
      {!minimized && <div className="overflow-y-auto flex-1 p-3 sm:p-4">
       <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (instruction.trim() && !instructionMutation.isPending) {
                  handleSubmit(e);
                }
              }
            }}
            className="w-full h-20 min-h-[60px] resize-y focus:ring-2 focus:ring-blue-500"
            placeholder="Ask a question, give a command, or modify the content... (Press Enter to send, Shift+Enter for new line)"
          />
          <div className="flex justify-between items-center">
            <VoiceRecorder 
              onTranscription={(text) => setInstruction(prev => prev + (prev ? ' ' : '') + text)}
              disabled={instructionMutation.isPending}
            />
            <Button
              type="submit"
              disabled={!instruction.trim() || instructionMutation.isPending}
              className="flex items-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>
                {instructionMutation.isPending ? "Processing..." : "Send Instruction"}
              </span>
            </Button>
          </div>
        </form>
        
        {/* AI Response Display */}
        {showResponse && (
          <div className="mt-6 p-4 bg-muted rounded-lg border">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-foreground">AI Response:</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowResponse(false)}
                className="text-xs"
              >
                Close
              </Button>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
              {response}
            </div>
          </div>
        )}
       </div>
      </div>}
    </section>
  );
}
