"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { BRAND } from "@/config/brand";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const STARTER_CHIPS = [
  "Car hire prices",
  "Entebbe airport transfer",
  "Safari packages",
  "Talk to a human on WhatsApp",
];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! Welcome to Sea View Tours & Travel — ...we care... How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: "user", content: text.trim() },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.reply ??
            "Sorry, I could not reach the assistant. You can WhatsApp us at 0701 157 839.",
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "Connection issue. Please WhatsApp us on 0701 157 839 or 0777 726 356.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI chatbot"
        className="fixed bottom-[calc(max(1.5rem,env(safe-area-inset-bottom))+4.5rem)] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-cyan text-white shadow-lg hover:bg-brand-cyan-dark sm:right-5"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-3 left-3 z-50 flex h-[70vh] max-h-[460px] flex-col overflow-hidden rounded-2xl border border-border-slate bg-white shadow-2xl sm:left-auto sm:right-5 sm:bottom-44 sm:h-[460px] sm:w-[380px]">
          <div className="flex items-center justify-between bg-deep-slate px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Sea View Assistant</p>
              <p className="text-[11px] text-slate-300">...we care...</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded p-1 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-soft-mist p-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  m.role === "user"
                    ? "ml-auto bg-brand-cyan text-white"
                    : "bg-white text-deep-slate border border-border-slate"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-slate-500">Assistant is typing…</div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-border-slate bg-white p-2">
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
              {STARTER_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    if (chip.includes("WhatsApp")) {
                      window.open(
                        `https://wa.me/${BRAND.phones[0].intl.replace("+", "")}?text=Hello%20Sea%20View%20Tours`,
                        "_blank"
                      );
                    } else {
                      sendMessage(chip);
                    }
                  }}
                  className="rounded-full border border-border-slate px-2.5 py-1 text-[11px] font-medium text-deep-slate hover:border-brand-cyan"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about cars, safaris, transfers..."
                className="min-h-[44px] flex-1 rounded-lg border border-border-slate px-3 text-sm outline-none focus:border-brand-cyan"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={loading}
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-action-orange-accessible text-white disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}