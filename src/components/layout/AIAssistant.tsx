"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Trash2,
  FileText,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";
import { useI18n } from "@/i18n/useI18n";
import { useAppStore, useAuthStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

const SUGGESTIONS = [
  "ai.q1", "ai.q2", "ai.q3", "ai.q4",
  "ai.q5", "ai.q6", "ai.q7", "ai.q8",
  "ai.q9", "ai.q10", "ai.q11",
];

export function AIAssistant() {
  const { t, locale } = useI18n();
  const { aiOpen, setAiOpen } = useAppStore();
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Initialize greeting when first opened
  useEffect(() => {
    if (aiOpen && messages.length === 0) {
      setMessages([{ role: "assistant", content: t("aiAssistant.greeting") }]);
    }
  }, [aiOpen, messages.length, t]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, loading]);

  const send = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
          locale,
        }),
      });
      const data = await res.json();
      const reply = data.reply ?? "Sorry, something went wrong.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Connection issue — please try again." },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const clear = () => {
    setMessages([{ role: "assistant", content: t("aiAssistant.greeting") }]);
  };

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!aiOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 220 }}
            onClick={() => setAiOpen(true)}
            className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full btn-brand-gradient text-white shadow-2xl group"
            aria-label={t("aiAssistant.open")}
          >
            <span className="absolute inset-0 rounded-full pulse-ring" />
            <Sparkles className="h-6 w-6 transition-transform group-hover:scale-110" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {aiOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[420px] flex flex-col h-[min(640px,85vh)] glass-strong rounded-2xl shadow-2xl overflow-hidden border border-border/40"
            role="dialog"
            aria-label={t("aiAssistant.title")}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 bg-gradient-to-r from-sky-500/10 to-indigo-500/10">
              <div className="flex items-center gap-2.5">
                <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl btn-brand-gradient text-white">
                  <Sparkles className="h-4 w-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
                </span>
                <div>
                  <div className="text-sm font-semibold leading-tight">{t("aiAssistant.title")}</div>
                  <div className="text-[11px] text-muted-foreground leading-tight">{t("aiAssistant.subtitle")}</div>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={clear}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                  aria-label={t("aiAssistant.clear")}
                  title={t("aiAssistant.clear")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setAiOpen(false)}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                  aria-label={t("aiAssistant.close")}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar"
            >
              {messages.map((m, i) => (
                <MessageBubble key={i} role={m.role} content={m.content} />
              ))}
              {loading && (
                <div className="flex items-start gap-2">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="glass-card rounded-2xl rounded-tl-sm px-3 py-2.5">
                    <div className="flex gap-1">
                      <Dot delay={0} />
                      <Dot delay={150} />
                      <Dot delay={300} />
                    </div>
                  </div>
                </div>
              )}

              {/* Suggestions (only show when conversation is short) */}
              {messages.length <= 1 && !loading && (
                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2 px-1">
                    {t("aiAssistant.suggestions")}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTIONS.slice(0, 6).map((s) => (
                      <button
                        key={s}
                        onClick={() => send(t(s))}
                        className="text-xs px-2.5 py-1.5 rounded-full glass-card hover:border-primary/40 transition-colors text-left"
                      >
                        {t(s)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick export actions */}
            {user && (
              <div className="px-3 py-2 border-t border-border/40 flex items-center gap-1.5 bg-muted/20">
                <button
                  onClick={() => toast.success(t("reports.generated"))}
                  className="inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <FileText className="h-3 w-3" />
                  {t("aiAssistant.exportPDF")}
                </button>
                <button
                  onClick={() => toast.success(t("common.exported"))}
                  className="inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ImageIcon className="h-3 w-3" />
                  {t("aiAssistant.exportPNG")}
                </button>
                <button
                  onClick={() => send(t("ai.q8"))}
                  className="ml-auto inline-flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RefreshCw className="h-3 w-3" />
                  {t("ai.q8")}
                </button>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border/40 bg-background/40">
              <div className="flex items-end gap-2">
                <Textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder={t("aiAssistant.placeholder")}
                  rows={1}
                  className="min-h-[42px] max-h-32 resize-none bg-background/60 text-sm"
                />
                <Button
                  size="icon"
                  onClick={() => send()}
                  disabled={!input.trim() || loading}
                  className="btn-brand-gradient text-white h-10 w-10 shrink-0"
                  aria-label={t("aiAssistant.send")}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground/70 mt-1.5 text-center">
                Patapo AI · {t("common.demo")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ role, content }: { role: string; content: string }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex items-start gap-2", isUser && "flex-row-reverse")}
    >
      <span
        className={cn(
          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
          isUser
            ? "bg-foreground text-background"
            : "bg-primary/10 text-primary"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </span>
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
          isUser
            ? "bg-foreground text-background rounded-tr-sm"
            : "glass-card rounded-tl-sm"
        )}
      >
        {content}
      </div>
    </motion.div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      className="h-1.5 w-1.5 rounded-full bg-primary"
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
      transition={{ repeat: Infinity, duration: 1, delay: delay / 1000 }}
    />
  );
}
