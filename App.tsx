import { useRef, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.7; // lembut
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {/* AUDIO GLOBAL */}
        <audio ref={audioRef} loop>
          <source src="/01.mp3" type="audio/mpeg" />
        </audio>

        {/* TOMBOL MUSIK */}
        <button
          onClick={toggleMusic}
          className="fixed bottom-4 right-4 z-50 rounded-full bg-black/70 px-4 py-2 text-sm text-white backdrop-blur hover:bg-black transition"
        >
          {isPlaying ? "pause music" : "play music"}
        </button>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
