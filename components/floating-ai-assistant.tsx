'use client';

import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { ChatInterface } from './chat-interface';

interface Job {
  id: string;
  title: string;
  description: string;
  location?: string;
  salary_min?: number;
  salary_max?: number;
  remote_policy?: string;
  skills?: string[];
  company?: { name?: string; description?: string };
  companies?: { name?: string; description?: string };
}

interface FloatingAIAssistantProps {
  job: Job;
}

export function FloatingAIAssistant({ job }: FloatingAIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [size, setSize] = useState({ width: 450, height: 650 });
  const [isResizing, setIsResizing] = useState(false);
  const [startResize, setStartResize] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing) {
        e.preventDefault();
        const deltaX = startResize.x - e.clientX;
        const deltaY = startResize.y - e.clientY;

        const newWidth = Math.max(400, Math.min(800, startResize.width + deltaX));
        const newHeight = Math.max(500, Math.min(900, startResize.height + deltaY));

        setSize({ width: newWidth, height: newHeight });
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'nwse-resize';
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing, startResize]);

  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStartResize({
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height
    });
    setIsResizing(true);
  };

  return (
    <>
      {/* Floating open button (when closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-50 group"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/40 via-cyan-500/40 to-emerald-500/40 rounded-full blur-xl animate-pulse"></div>

            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 animate-[spin_8s_linear_infinite]"></div>

            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 via-emerald-400 to-cyan-500 flex items-center justify-center shadow-2xl shadow-emerald-500/50 group-hover:shadow-emerald-500/70 transition-all duration-300 group-hover:scale-110">
              <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-emerald-600/20 to-transparent"></div>

              <Sparkles className="h-7 w-7 text-white relative z-10 animate-[pulse_2s_ease-in-out_infinite]" strokeWidth={2} />

              <div className="absolute top-1 right-1 w-2 h-2 bg-emerald-300 rounded-full shadow-lg shadow-emerald-300/50 animate-pulse"></div>
            </div>
          </div>
        </button>
      )}

      {/* Chat panel stays mounted; visibility controlled by isOpen */}
      <div
        className={`fixed bottom-4 right-4 z-50 flex flex-col bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          width: `${size.width}px`,
          height: `${size.height}px`,
        }}
      >
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span className="text-sm font-medium text-white">AI Assistant</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close AI Assistant"
          >
            <X className="h-4 w-4 text-zinc-400 hover:text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          {/* ChatInterface remains mounted so messages persist while on this page */}
          <ChatInterface job={job} />
        </div>

        <div
          className="absolute top-0 left-0 w-6 h-6 cursor-nwse-resize group hover:bg-emerald-500/10 transition-colors rounded-br-lg flex items-start justify-start"
          onMouseDown={handleResizeStart}
        >
          <div className="w-3 h-3 border-l-2 border-t-2 border-zinc-600 group-hover:border-emerald-500 transition-colors ml-1 mt-1"></div>
        </div>
      </div>
    </>
  );
}
