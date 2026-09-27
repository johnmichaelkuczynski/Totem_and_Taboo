import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { BookOpen, Edit3, List, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import NavigationSidebar from "@/components/navigation-sidebar";
import InstructionInterface from "@/components/instruction-interface";
import { usePanelResize } from "@/hooks/use-panel-resize";
import DocumentContent from "@/components/document-content";

import ChatInterface from "@/components/chat-interface";
import ModelSelector from "@/components/model-selector";
import MathToggle from "@/components/math-toggle";
import RewriteModal from "@/components/rewrite-modal";
import PassageDiscussionModal from "@/components/passage-discussion-modal";
import QuizModal from "@/components/quiz-modal";
import StudyGuideModal from "@/components/study-guide-modal";
import StudentTestModal from "@/components/student-test-modal";
import PodcastModal from "@/components/podcast-modal";
import NarrationModal from "@/components/narration-modal";


import ChunkingModal from "@/components/chunking-modal";


import { initializeMathRenderer } from "@/lib/math-renderer";
import { bookContent, getFullDocumentContent } from "@shared/book-content";
import type { AIModel } from "@shared/schema";

export default function LivingBook() {
  const [selectedModel, setSelectedModel] = useState<AIModel>("openai");
  const [mathMode, setMathMode] = useState<boolean>(true);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(64);
  const [chatMinimized, setChatMinimized] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"contents" | "chat" | null>(null);
  const tocResize = usePanelResize(192, 140, () => window.innerWidth - 320 - (chatMinimized ? 42 : 220), "width");
  const chatResize = usePanelResize(340, 220, () => window.innerWidth - Math.min(tocResize.size, window.innerWidth - 540) - 320, "width", -1);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeMobilePanel = () => {
      if (desktop.matches) setMobilePanel(null);
    };
    desktop.addEventListener("change", closeMobilePanel);
    return () => desktop.removeEventListener("change", closeMobilePanel);
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    const observer = new ResizeObserver(() => setHeaderHeight(headerRef.current?.offsetHeight ?? 64));
    observer.observe(headerRef.current);
    setHeaderHeight(headerRef.current.offsetHeight);
    return () => observer.disconnect();
  }, []);

  const [selectedTextForChat, setSelectedTextForChat] = useState<string>("");
  const [rewriteModalOpen, setRewriteModalOpen] = useState(false);
  const [rewriteMode, setRewriteMode] = useState<"selection" | "chunks">("chunks");
  const [selectedTextForRewrite, setSelectedTextForRewrite] = useState<string>("");
  const [passageDiscussionOpen, setPassageDiscussionOpen] = useState(false);
  const [selectedTextForDiscussion, setSelectedTextForDiscussion] = useState<string>("");
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [selectedTextForQuiz, setSelectedTextForQuiz] = useState<string>("");
  const [quizChunkIndex, setQuizChunkIndex] = useState<number | null>(null);
  const [studyGuideModalOpen, setStudyGuideModalOpen] = useState(false);
  const [selectedTextForStudyGuide, setSelectedTextForStudyGuide] = useState<string>("");
  const [studyGuideChunkIndex, setStudyGuideChunkIndex] = useState<number | null>(null);
  const [studentTestModalOpen, setStudentTestModalOpen] = useState(false);
  const [selectedTextForStudentTest, setSelectedTextForStudentTest] = useState<string>("");
  const [studentTestChunkIndex, setStudentTestChunkIndex] = useState<number | null>(null);
  const [podcastModalOpen, setPodcastModalOpen] = useState(false);
  const [selectedTextForPodcast, setSelectedTextForPodcast] = useState<string>("");
  const [narrationModalOpen, setNarrationModalOpen] = useState(false);
  const [selectedTextForNarration, setSelectedTextForNarration] = useState<string>("");


  const [chunkingModalOpen, setChunkingModalOpen] = useState(false);
  const [pendingChunkText, setPendingChunkText] = useState<string>("");



  useEffect(() => {
    initializeMathRenderer();
  }, []);



  const handleTextSelectedForChat = (text: string) => {
    setSelectedTextForChat(text);
    setChatMinimized(false);
    setMobilePanel("chat");
  };

  const handleSelectedTextUsed = () => {
    setSelectedTextForChat("");
  };



  const handleRewriteFromSelection = (text: string) => {
    setSelectedTextForRewrite(text);
    setRewriteMode("selection");
    setRewriteModalOpen(true);
  };

  const handleChunkRewrite = () => {
    setSelectedTextForRewrite("");
    setRewriteMode("chunks");
    setRewriteModalOpen(true);
  };

  const handleRewriteModalClose = () => {
    setRewriteModalOpen(false);
    setSelectedTextForRewrite("");
  };

  const handlePassageDiscussion = (text: string) => {
    setSelectedTextForDiscussion(text);
    setPassageDiscussionOpen(true);
  };

  const handlePassageDiscussionClose = () => {
    setPassageDiscussionOpen(false);
    setSelectedTextForDiscussion("");
  };



  const handleChunkAction = (chunk: string, chunkIndex: number, action: 'quiz' | 'chat' | 'rewrite' | 'study-guide' | 'student-test') => {
    if (action === 'quiz') {
      setSelectedTextForQuiz(chunk);
      setQuizChunkIndex(chunkIndex);
      setQuizModalOpen(true);
    } else if (action === 'chat') {
      setSelectedTextForChat(chunk);
      setChatMinimized(false);
      setMobilePanel("chat");
    } else if (action === 'rewrite') {
      setSelectedTextForRewrite(chunk);
      setRewriteMode("selection");
      setRewriteModalOpen(true);
    } else if (action === 'study-guide') {
      setSelectedTextForStudyGuide(chunk);
      setStudyGuideChunkIndex(chunkIndex);
      setStudyGuideModalOpen(true);
    } else if (action === 'student-test') {
      setSelectedTextForStudentTest(chunk);
      setStudentTestChunkIndex(chunkIndex);
      setStudentTestModalOpen(true);
    }
  };

  const handleCreateStudyGuideFromSelection = (text: string) => {
    const wordCount = text.split(/\s+/).length;
    
    if (wordCount > 1000) {
      setPendingChunkText(text);
      setChunkingModalOpen(true);
    } else {
      setSelectedTextForStudyGuide(text);
      setStudyGuideChunkIndex(null);
      setStudyGuideModalOpen(true);
    }
  };

  const handleTestMeFromSelection = (text: string) => {
    const wordCount = text.split(/\s+/).length;
    
    if (wordCount > 1000) {
      setPendingChunkText(text);
      setChunkingModalOpen(true);
    } else {
      setSelectedTextForStudentTest(text);
      setStudentTestChunkIndex(null);
      setStudentTestModalOpen(true);
    }
  };



  const handleStudyGuideModalClose = () => {
    setStudyGuideModalOpen(false);
    setSelectedTextForStudyGuide("");
    setStudyGuideChunkIndex(null);
  };

  const handleStudentTestModalClose = () => {
    setStudentTestModalOpen(false);
    setSelectedTextForStudentTest("");
    setStudentTestChunkIndex(null);
  };

  const handleGeneratePodcastFromSelection = (text: string) => {
    setSelectedTextForPodcast(text);
    setPodcastModalOpen(true);
  };

  const handlePodcastModalClose = () => {
    setPodcastModalOpen(false);
    setSelectedTextForPodcast("");
  };

  const handleNarrateTextFromSelection = (text: string) => {
    setSelectedTextForNarration(text);
    setNarrationModalOpen(true);
  };

  const handleNarrationModalClose = () => {
    setNarrationModalOpen(false);
    setSelectedTextForNarration("");
  };



  const handleQuizModalClose = () => {
    setQuizModalOpen(false);
    setSelectedTextForQuiz("");
    setQuizChunkIndex(null);
  };

  const handleChunkingModalClose = () => {
    setChunkingModalOpen(false);
    setPendingChunkText("");
  };




  const getFullDocumentText = () => {
    return bookContent.sections
      .map((section: any) => section.content)
      .join('\n\n');
  };



  return (
    <div className="bg-background text-foreground min-h-screen" style={{ "--book-header-height": `${headerHeight}px` } as React.CSSProperties}>
      {/* Header */}
      <header ref={headerRef} className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-1 min-h-16 py-2 lg:py-0">
            <div className="flex items-center gap-1 sm:gap-3 min-w-0">
              <BookOpen className="text-primary w-4 h-4 flex-shrink-0" />
              <div className="flex flex-col min-w-0">
                <h1 className="font-inter font-semibold text-sm sm:text-base text-foreground truncate">
                  Totem and Taboo
                </h1>
                <div className="hidden sm:flex items-center space-x-3">
                  <a 
                    href="mailto:CONTACT@ZHISYSTEMS.AI"
                    className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                    data-testid="link-contact-us"
                  >
                    Contact Us
                  </a>
                  <Link
                    href="/administrative"
                    className="text-xs text-muted-foreground hover:text-foreground hover:underline"
                    data-testid="link-administrative"
                  >
                    Administrative
                  </Link>
                  <Link href="/diagnostics" className="text-xs text-muted-foreground hover:text-foreground hover:underline" data-testid="link-diagnostics">
                    Diagnostics
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 md:gap-2 min-w-0 w-full lg:w-auto">
              <MathToggle 
                mathMode={mathMode} 
                onToggle={setMathMode} 
              />

              <Button
                variant="outline"
                size="sm"
                onClick={handleChunkRewrite}
                className="flex items-center space-x-1 sm:space-x-2 shrink-0"
              >
                <Edit3 className="w-4 h-4" />
                <span className="hidden sm:inline">Rewrite Document</span>
                <span className="sm:hidden">Rewrite</span>
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const fullText = getFullDocumentContent();
                  handleCreateStudyGuideFromSelection(fullText);
                }}
                className="flex items-center space-x-1 sm:space-x-2 text-blue-600 border-blue-200 hover:bg-blue-50 shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Study Guide</span>
                <span className="sm:hidden">Guide</span>
              </Button>



              <ModelSelector 
                selectedModel={selectedModel} 
                onModelChange={setSelectedModel} 
              />

            </div>
          </div>
        </div>
      </header>

      <div className="flex md:hidden items-center gap-1 p-1 border-b border-border">
        <Button variant="outline" size="sm" onClick={() => setMobilePanel("contents")}><List className="w-4 h-4 mr-1" /> Contents</Button>
        <Button variant="outline" size="sm" onClick={() => { setChatMinimized(false); setMobilePanel("chat"); }}><MessageCircle className="w-4 h-4 mr-1" /> Chat</Button>
        <a href="mailto:CONTACT@ZHISYSTEMS.AI" className="ml-auto text-xs text-muted-foreground underline" aria-label="Email CONTACT@ZHISYSTEMS.AI">Contact</a>
        <Link href="/diagnostics" className="text-xs text-muted-foreground underline">Diagnostics</Link>
      </div>
      <div className="flex max-w-none w-full pb-12">
        {/* Desktop widths are draggable; mobile panels open over the document. */}
        <div className={`${mobilePanel === "contents" ? "fixed bottom-0 top-[var(--book-header-height)] left-0 z-40 w-[min(85vw,340px)] bg-card shadow-xl" : "hidden"} md:block md:sticky md:top-[var(--book-header-height)] md:self-start md:flex-shrink-0 md:h-[calc(100vh-var(--book-header-height))]`}>
          <div className="hidden md:block" style={{ width: `min(${tocResize.size}px, calc(100vw - ${chatMinimized ? 362 : 540}px))` }}>
            <NavigationSidebar />
          </div>
          {mobilePanel === "contents" && <div className="md:hidden h-full">
            <Button variant="ghost" size="sm" onClick={() => setMobilePanel(null)} className="absolute right-2 top-2 z-10" aria-label="Close contents"><X className="w-4 h-4" /></Button>
            <NavigationSidebar onNavigate={() => setMobilePanel(null)} />
          </div>}
          <div {...tocResize} role="separator" aria-label="Resize table of contents" aria-orientation="vertical" aria-valuemin={140} aria-valuenow={tocResize.size} tabIndex={0} title="Drag to resize table of contents" className="hidden md:block absolute right-0 top-0 bottom-0 w-2 cursor-col-resize touch-none bg-border/40 hover:bg-primary/50 focus:bg-primary/50 z-10" />
        </div>

        {/* Main Content Area - WIDER: Double the width for better readability */}
        <main className="flex-1 min-w-0 max-w-none px-2 md:px-4">
          {/* Document Content */}
          <DocumentContent 
            mathMode={mathMode}
            onTextSelectedForChat={handleTextSelectedForChat}
            onRewriteFromSelection={handleRewriteFromSelection}
            onPassageDiscussion={handlePassageDiscussion}
            onCreateStudyGuide={handleCreateStudyGuideFromSelection}
            onTestMe={handleTestMeFromSelection}
            onGeneratePodcast={handleGeneratePodcastFromSelection}
            onNarrateText={handleNarrateTextFromSelection}
          />
        </main>

        {/* Chat remains mounted so drafts and conversation survive minimization. */}
        <div className={`${mobilePanel === "chat" ? "fixed inset-x-0 top-[var(--book-header-height)] bottom-[42px] z-40 bg-card shadow-xl" : "hidden"} md:block md:sticky md:top-[var(--book-header-height)] md:self-start md:flex-shrink-0 md:h-[calc(100vh-var(--book-header-height)-42px)]`}>
          {!chatMinimized && <div {...chatResize} role="separator" aria-label="Resize chat panel" aria-orientation="vertical" aria-valuemin={220} aria-valuenow={chatResize.size} tabIndex={0} title="Drag to resize chat" className="hidden md:block absolute left-0 top-0 bottom-0 w-2 cursor-col-resize touch-none bg-border/40 hover:bg-primary/50 focus:bg-primary/50 z-10" />}
          <div className="w-full h-full md:w-[var(--chat-width)]" style={{ "--chat-width": chatMinimized ? "42px" : `min(${chatResize.size}px, calc(100vw - min(${tocResize.size}px, calc(100vw - 540px)) - 320px))` } as React.CSSProperties}>
            {mobilePanel === "chat" && <Button variant="ghost" size="sm" onClick={() => setMobilePanel(null)} className="md:hidden absolute right-1 top-14 z-10" aria-label="Close chat"><X className="w-4 h-4" /> Close</Button>}
          <ChatInterface 
            selectedModel={selectedModel} 
            mathMode={mathMode}
            selectedText={selectedTextForChat}
            onSelectedTextUsed={() => setSelectedTextForChat("")}
             minimized={chatMinimized}
             onToggleMinimized={() => {
               if (mobilePanel === "chat" && window.matchMedia("(max-width: 767px)").matches) setMobilePanel(null);
               else setChatMinimized(value => !value);
             }}
          />
          </div>
        </div>
      </div>
      <InstructionInterface selectedModel={selectedModel} mathMode={mathMode} />



      {/* Rewrite Modal */}
      <RewriteModal
        isOpen={rewriteModalOpen}
        onClose={handleRewriteModalClose}
        selectedModel={selectedModel}
        mode={rewriteMode}
        selectedText={selectedTextForRewrite}
        fullDocumentText={getFullDocumentContent()}
      />

      {/* Passage Discussion Modal */}
      <PassageDiscussionModal
        isOpen={passageDiscussionOpen}
        onClose={handlePassageDiscussionClose}
        selectedText={selectedTextForDiscussion}
        selectedModel={selectedModel}
        mathMode={mathMode}
      />

      {/* Quiz Modal */}
      <QuizModal
        isOpen={quizModalOpen}
        onClose={handleQuizModalClose}
        sourceText={selectedTextForQuiz}
        chunkIndex={quizChunkIndex}
        selectedModel={selectedModel}
      />

      {/* Study Guide Modal */}
      <StudyGuideModal
        isOpen={studyGuideModalOpen}
        onClose={handleStudyGuideModalClose}
        sourceText={selectedTextForStudyGuide}
        chunkIndex={studyGuideChunkIndex}
        selectedModel={selectedModel}
      />

      {/* Student Test Modal */}
      <StudentTestModal
        isOpen={studentTestModalOpen}
        onClose={handleStudentTestModalClose}
        selectedText={selectedTextForStudentTest}
        selectedModel={selectedModel}
        mathMode={mathMode}
        chunkIndex={studentTestChunkIndex ?? undefined}
      />

      {/* Podcast Modal */}
      <PodcastModal
        isOpen={podcastModalOpen}
        onClose={handlePodcastModalClose}
        selectedText={selectedTextForPodcast}
        defaultModel={selectedModel}
      />

      {/* Narration Modal */}
      <NarrationModal
        isOpen={narrationModalOpen}
        onClose={handleNarrationModalClose}
        selectedText={selectedTextForNarration}
        defaultModel={selectedModel}
      />



      {/* Chunking Modal */}
      <ChunkingModal
        isOpen={chunkingModalOpen}
        onClose={handleChunkingModalClose}
        text={pendingChunkText}
        onChunkAction={handleChunkAction}
      />

    </div>
  );
}
