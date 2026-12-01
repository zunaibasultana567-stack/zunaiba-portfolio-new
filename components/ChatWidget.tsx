"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { LuMessageCircle, LuSendHorizontal, LuX } from "react-icons/lu";
import { chatbot, chatLimits } from "@/data/chatbot";
import { hireButton } from "./buttonStyles";

// "error" notes are shown in the chat but never sent back to the assistant.
type Message = {
  role: "user" | "assistant";
  content: string;
  error?: boolean;
};

const botBubble =
  "mr-auto max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-mist px-4 py-2.5 text-ink";
const userBubble =
  "ml-auto max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent-deep px-4 py-2.5 text-white";

// True with a mouse or trackpad. On touch screens the text box is not focused
// automatically, so the keyboard does not cover the chat.
const hasMouse = () => window.matchMedia("(pointer: fine)").matches;

// Floating chat assistant. It sits in the root layout, so the conversation stays
// while the visitor moves between pages.
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const wasOpen = useRef(false);

  // keeps the keyboard focus inside the chat, so Escape keeps working
  function focusChat() {
    (hasMouse() ? field.current : panel.current)?.focus();
  }

  useEffect(() => {
    if (open) focusChat();
    else if (wasOpen.current) launcher.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // newest message stays in view
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [open, messages, sending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || sending) return;

    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setSending(true);
    focusChat();

    let answer: Message = {
      role: "assistant",
      content: chatbot.errorText,
      error: true,
    };
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((m) => !m.error)
            .slice(-chatLimits.history)
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data: { reply?: string; error?: string } = await response.json();
      if (response.ok && data.reply) {
        answer = { role: "assistant", content: data.reply };
      } else if (data.error) {
        answer.content = data.error;
      }
    } catch {
      // no connection or an unreadable answer: the general note is shown
    }
    setMessages((current) => [...current, answer]);
    setSending(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  return (
    <>
      {open && (
        <div
          ref={panel}
          id="chat-panel"
          role="dialog"
          aria-labelledby="chat-title"
          tabIndex={-1}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          className="fixed inset-x-0 bottom-0 z-[60] flex h-[85dvh] flex-col overflow-hidden rounded-t-3xl border border-navy/10 bg-white shadow-[0_24px_60px_rgba(23,37,84,0.35)] outline-none sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[34rem] sm:max-h-[calc(100dvh-8rem)] sm:w-96 sm:rounded-3xl"
        >
          <div className="flex items-center justify-between gap-3 bg-navy px-5 py-4">
            <div>
              <h2
                id="chat-title"
                className="font-display text-base font-extrabold text-white"
              >
                {chatbot.title}
              </h2>
              <p className="text-xs text-soft/80">{chatbot.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/15"
            >
              <LuX aria-hidden className="h-5 w-5" />
            </button>
          </div>

          <div
            ref={list}
            role="log"
            aria-label="Conversation"
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm leading-relaxed"
          >
            <p className={botBubble}>{chatbot.welcome}</p>

            {messages.length === 0 && (
              <ul className="flex flex-col items-start gap-2">
                {chatbot.quickReplies.map((reply) => (
                  <li key={reply}>
                    <button
                      type="button"
                      onClick={() => send(reply)}
                      className="rounded-full border border-accent/30 bg-white px-4 py-2 text-left font-semibold text-navy transition hover:border-accent hover:bg-soft"
                    >
                      {reply}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {messages.map((m, i) => (
              <p
                key={i}
                className={`${m.role === "user" ? userBubble : botBubble} ${
                  m.error ? "border border-accent-deep/30" : ""
                }`}
              >
                <span className="sr-only">
                  {m.role === "user" ? "You: " : "Assistant: "}
                </span>
                {m.content}
              </p>
            ))}

            {sending && (
              <div className={`${botBubble} flex w-fit gap-1 py-4`}>
                <span className="sr-only">Assistant is typing</span>
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    aria-hidden
                    className="h-2 w-2 animate-bounce rounded-full bg-navy/50"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-navy/10 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <label htmlFor="chat-message" className="sr-only">
              Your message
            </label>
            <input
              ref={field}
              id="chat-message"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={chatLimits.userChars}
              autoComplete="off"
              enterKeyHint="send"
              placeholder="Type your message"
              // 16px text stops iPhones zooming in when the box is tapped
              className="min-w-0 flex-1 rounded-full border border-navy/20 bg-white px-4 py-2.5 text-base text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className={`grid h-11 w-11 shrink-0 place-items-center disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-accent-deep ${hireButton}`}
            >
              <LuSendHorizontal aria-hidden className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      <button
        suppressHydrationWarning
        ref={launcher}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        aria-label={open ? "Close chat" : "Open chat"}
        // on phones the open panel covers this corner, so the button steps aside
        className={`fixed bottom-4 right-4 z-[60] h-14 w-14 place-items-center sm:bottom-6 sm:right-6 ${hireButton} ${
          open ? "hidden sm:grid" : "grid"
        }`}
      >
        {open ? (
          <LuX aria-hidden className="h-6 w-6" />
        ) : (
          <LuMessageCircle aria-hidden className="h-7 w-7" />
        )}
      </button>
    </>
  );
}
