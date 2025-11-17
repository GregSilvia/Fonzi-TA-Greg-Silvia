'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, Send, Loader2 } from 'lucide-react';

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

interface Message {
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
}

interface ChatInterfaceProps {
  job: Job;
}

export function ChatInterface({ job }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Scroll container + sentinel at bottom
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to the latest message whenever messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`/api/jobs/${job.id}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.reply || 'Sorry, I could not generate a response.'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        error: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const retryLastMessage = async () => {
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (!lastUserMessage) return;

    setMessages(prev => prev.filter(m => !m.error));
    setInput(lastUserMessage.content);
  };

  const suggestedQuestions = [
    "Is this role remote?",
    "What's the salary range?",
    "What skills are required?"
  ];

  const jobCompany = job.company || job.companies;

  return (
    <Card className="relative border-0 overflow-hidden h-full flex flex-col backdrop-blur-2xl shadow-2xl shadow-black/50">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-zinc-900/95 to-slate-900/95"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl"></div>

      <div className="relative border-b border-white/[0.06] px-5 py-4 bg-gradient-to-r from-emerald-500/5 via-transparent to-cyan-500/5">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent"></div>
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 rounded-xl blur-md"></div>
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-emerald-400" strokeWidth={2} />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
              <p className="text-xs text-zinc-400">Ask anything about this role</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50"></div>
            <span className="text-[10px] font-medium text-emerald-400/80 uppercase tracking-wider">Live</span>
          </div>
        </div>
      </div>

      <div className="relative px-5 py-3 border-b border-white/[0.06] bg-gradient-to-r from-white/[0.02] to-transparent">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-500">Asking about:</span>
          <span className="font-medium text-white">{job.title}</span>
          <span className="text-zinc-600">@</span>
          <span className="text-emerald-400">{jobCompany?.name}</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5 text-xs text-zinc-500">
          {job.location && (
            <>
              <span>{job.location}</span>
              <span className="text-zinc-700">•</span>
            </>
          )}
          {job.remote_policy && (
            <>
              <span>{job.remote_policy}</span>
              <span className="text-zinc-700">•</span>
            </>
          )}
          {job.salary_min && job.salary_max && (
            <span>${(job.salary_min / 1000).toFixed(0)}k–${(job.salary_max / 1000).toFixed(0)}k</span>
          )}
        </div>
      </div>

      <CardContent className="relative p-0 flex flex-col flex-1 min-h-0">
        <ScrollArea ref={scrollRef} className="flex-1 px-5 py-5">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 px-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 blur-2xl rounded-full"></div>
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/15 to-emerald-500/20 border border-emerald-500/20 flex items-center justify-center shadow-xl shadow-emerald-500/20">
                  <Sparkles className="h-9 w-9 text-emerald-400" strokeWidth={2} />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">How can I help?</h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                  I know everything about this position. Ask me about responsibilities, requirements, or benefits.
                </p>
              </div>

              <div className="space-y-2 w-full pt-3">
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-3">Suggested questions</p>
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(question)}
                    className="group w-full text-left px-4 py-3 rounded-lg bg-white/[0.03] hover:bg-gradient-to-br hover:from-emerald-500/10 hover:to-cyan-500/5 transition-all duration-300 text-sm text-zinc-400 hover:text-zinc-300"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div className="space-y-2">
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-xl ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20'
                          : message.error
                          ? 'bg-red-500/10 border border-red-500/20 text-red-300'
                          : 'bg-white/[0.04] text-zinc-300'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                    </div>
                    {message.error && (
                      <button
                        onClick={retryLastMessage}
                        className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        Retry →
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/[0.04] rounded-xl px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sentinel element to auto-scroll to bottom */}
          <div ref={messagesEndRef} />
        </ScrollArea>

        <div className="relative border-t border-white/[0.06] px-5 py-4">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <form onSubmit={sendMessage} className="relative flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              disabled={loading}
              className="flex-1 rounded-lg bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500 focus:bg-white/[0.06] focus:border-emerald-500/30 focus:ring-1 focus:ring-emerald-500/20 h-11 px-4 text-sm transition-all duration-200"
            />
            <Button
              type="submit"
              disabled={loading || !input.trim()}
              size="icon"
              className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 transition-all duration-200 w-11 h-11 flex-shrink-0 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
              ) : (
                <Send className="h-4 w-4" strokeWidth={2} />
              )}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
