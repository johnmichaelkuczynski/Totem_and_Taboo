import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LivingBook from "@/pages/living-book";
import Administrative from "@/pages/administrative";
import Diagnostics from "@/pages/diagnostics";

import NotFound from "@/pages/not-found";

function useTrackVisit() {
  useEffect(() => {
    try {
      let visitorId = localStorage.getItem("visitor_id");
      if (!visitorId) {
        visitorId =
          (crypto as any).randomUUID?.() ||
          `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        localStorage.setItem("visitor_id", visitorId!);
      }
      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId, path: window.location.pathname }),
      }).catch(() => {});
    } catch {
      // tracking should never break the app
    }
  }, []);
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LivingBook} />
      <Route path="/administrative" component={Administrative} />
      <Route path="/diagnostics" component={Diagnostics} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useTrackVisit();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
