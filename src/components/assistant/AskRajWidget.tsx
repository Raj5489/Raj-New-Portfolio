import { useEffect, useId, useRef, useState } from "react";
import { clsx } from "clsx";
import { askRaj } from "../../lib/fuse";
import { ChatMessage } from "./ChatMessage";
import { SuggestedQuestions } from "./SuggestedQuestions";

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
}

let nextId = 1;

interface AskRajWidgetProps {
  variant?: "floating" | "inline";
}

const GREETING =
  "Hi! I’m a local assistant that answers only from Raj’s own data. Try a suggested question below, or type your own.";

export function AskRajWidget({ variant = "floating" }: AskRajWidgetProps) {
  const [open, setOpen] = useState(variant === "inline");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", text: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  const send = (raw: string) => {
    const q = raw.trim();
    if (!q || thinking) return;
    setMessages((m) => [...m, { id: nextId++, role: "user", text: q }]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      const answer = askRaj(q);
      setMessages((m) => [
        ...m,
        { id: nextId++, role: "assistant", text: answer },
      ]);
      setThinking(false);
    }, 450);
  };

  const panel = (
    <div
      data-testid={variant === "inline" ? "ask-raj-inline" : "ask-raj-panel"}
      className={clsx(
        "glass flex flex-col overflow-hidden rounded-2xl",
        variant === "inline"
          ? "h-[420px]"
          : "h-[min(480px,calc(100dvh-7rem))] w-[min(92vw,380px)]",
      )}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-lg">
          🤖
        </span>
        <div>
          <p className="font-display text-sm font-semibold text-ink">Ask Raj</p>
          <p className="text-xs text-muted">Answers from his data only</p>
        </div>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {messages.map((m) => (
          <ChatMessage key={m.id} role={m.role} text={m.text} />
        ))}
        {thinking && (
          <div className="flex justify-start">
            <div className="glass rounded-2xl rounded-bl-sm px-3.5 py-2 text-sm text-muted">
              typing…
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-line px-4 py-3">
        <SuggestedQuestions onSelect={send} />
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <label htmlFor={inputId} className="sr-only">
            Ask Raj a question
          </label>
          <input
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything…"
            className="min-w-0 flex-1 rounded-lg border border-line bg-panel/60 px-3 py-2 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
          />
          <button
            type="submit"
            disabled={thinking || !input.trim()}
            className="rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-canvas transition-opacity disabled:opacity-40 cursor-pointer"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );

  if (variant === "inline") {
    return panel;
  }

  return (
    <>
      {open && (
        <div
          data-testid="ask-raj-floating"
          className="fixed bottom-24 right-5 z-[100]"
        >
          {panel}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Ask Raj chat" : "Open Ask Raj chat"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-[100] inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-canvas shadow-[0_8px_30px_-8px] shadow-accent/70 transition-transform hover:scale-105 cursor-pointer"
      >
        {open ? "✕" : "🤖"}
      </button>
    </>
  );
}
