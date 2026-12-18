"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Trash2, X } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "Tell me about Junaid's projects",
  "What tech stack does he use?",
  "Explain the Agentic AI app",
  "How can I contact or hire him?",
];

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm **Gemini**, Junaid's AI portfolio assistant. Ask me anything about his projects, skills, services, education, or how to collaborate.",
};

const GeminiIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="geminiBtnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="50%" stopColor="#A78BFA" />
        <stop offset="100%" stopColor="#22D3EE" />
      </linearGradient>
    </defs>
    <path
      d="M12 1.5C12.7 7.1 16.9 11.3 22.5 12C16.9 12.7 12.7 16.9 12 22.5C11.3 16.9 7.1 12.7 1.5 12C7.1 11.3 11.3 7.1 12 1.5Z"
      fill="url(#geminiBtnGrad)"
    />
  </svg>
);

function renderFormattedText(text: string) {
  // Lightweight safe formatting for **bold** segments without dangerouslySetInnerHTML
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? "mt-1.5" : ""}>
        {parts.map((part, i) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={i} className="font-semibold text-[var(--text-heading)]">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <React.Fragment key={i}>{part}</React.Fragment>
          )
        )}
      </p>
    );
  });
}

const GeminiAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"gemini" | "local" | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 180);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.reply) {
        throw new Error(data?.error || "Something went wrong.");
      }

      if (data.mode === "gemini" || data.mode === "local") {
        setMode(data.mode);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            "Sorry, I couldn't respond right now. Please try again or reach out via the **Contact** section.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Floating Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="Gemini AI Portfolio Assistant"
            className="glass-panel-strong fixed sm:absolute bottom-20 sm:bottom-16 left-4 right-4 sm:left-0 sm:right-auto sm:w-[370px] h-[480px] max-h-[72vh] rounded-3xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--border-glass)] bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-white/10 border border-[var(--border-glass)]">
                  <GeminiIcon className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-[var(--text-heading)]">
                      Gemini Assistant
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide bg-[rgba(var(--accent-rgb),0.2)] text-[var(--accent)]">
                      {mode === "gemini" ? "Live AI" : "Portfolio AI"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Ask about Junaid&apos;s work
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Clear chat"
                  aria-label="Clear chat history"
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Gemini Assistant"
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      msg.role === "user"
                        ? "btn-gradient text-white rounded-br-sm"
                        : "glass-pill text-[var(--text-body)] rounded-bl-sm"
                    }`}
                  >
                    {renderFormattedText(msg.content)}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="glass-pill rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-bounce"
                        style={{ animationDelay: `${i * 0.14}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Starter Prompts */}
              {messages.length === 1 && !loading && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-[11px] font-medium px-3 py-1.5 rounded-full border border-[var(--border-glass)] bg-white/5 text-[var(--text-body)] hover:border-[var(--border-glass-hover)] hover:text-[var(--text-heading)] transition-colors text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[var(--border-glass)] flex items-center gap-2 bg-white/[0.02]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Gemini anything..."
                aria-label="Ask Gemini Assistant"
                className="glass-input flex-1 px-3.5 py-2 rounded-full text-xs sm:text-sm"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="btn-gradient h-9 w-9 rounded-full flex items-center justify-center shrink-0 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Close Gemini AI Assistant" : "Open Gemini AI Assistant"}
        aria-expanded={open}
        className="glass-panel-strong h-12 px-4 rounded-full flex items-center gap-2 text-[var(--text-heading)] hover:border-[var(--border-glass-hover)] shadow-xl"
      >
        <motion.span
          animate={open ? { rotate: 45 } : { rotate: [0, 12, -12, 0] }}
          transition={
            open
              ? { duration: 0.2 }
              : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
          className="flex items-center justify-center"
        >
          <GeminiIcon className="w-5 h-5" />
        </motion.span>
        <span className="text-xs font-bold tracking-wide hidden sm:inline">
          {open ? "Close" : "Ask Gemini"}
        </span>
      </motion.button>
    </div>
  );
};

export default GeminiAssistant;
