"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Send, X, Minus, Loader2 } from "lucide-react";
import type { Chatbot as ChatCfg } from "@/lib/types";
import ScrollTop from "./ScrollTop";

type Msg = { role: "user" | "assistant"; content: string };

/* --- tiny safe markdown: **bold**, [label](url), line breaks --- */
function render(text: string) {
  const out: React.ReactNode[] = [];
  text.split("\n").forEach((line, li) => {
    const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
    let last = 0;
    let m: RegExpExecArray | null;
    const parts: React.ReactNode[] = [];
    while ((m = re.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("**")) parts.push(<strong key={m.index} className="font-semibold text-white">{tok.slice(2, -2)}</strong>);
      else {
        const lm = tok.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
        const href = lm[2];
        const safe = /^(\/|https?:|mailto:|tel:)/.test(href) ? href : "#";
        parts.push(
          <a key={m.index} href={safe} className="font-medium text-emerald-300 underline underline-offset-2 hover:text-emerald-200" {...(safe.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {lm[1]}
          </a>
        );
      }
      last = m.index + tok.length;
    }
    if (last < line.length) parts.push(line.slice(last));
    out.push(
      <span key={li} className="block min-h-[0.6em]">
        {parts}
      </span>
    );
  });
  return out;
}

/* --- the robot with eyes that follow the cursor --- */
function Robot({ size = 76, look, waving }: { size?: number; look: { x: number; y: number }; waving?: boolean }) {
  const px = look.x * 5.5;
  const py = look.y * 4.5;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* antenna */}
      <div className="absolute left-1/2 top-[2%] h-[16%] w-[3px] -translate-x-1/2 rounded bg-slate-300" />
      <div className="absolute left-1/2 top-[-4%] h-[14%] w-[14%] -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_14px_3px_rgba(74,222,128,.75)]" />
      {/* ears */}
      <div className="absolute left-[2%] top-[42%] h-[24%] w-[10%] rounded-l-full bg-gradient-to-b from-emerald-400 to-teal-600" />
      <div className="absolute right-[2%] top-[42%] h-[24%] w-[10%] rounded-r-full bg-gradient-to-b from-emerald-400 to-teal-600" />
      {/* head */}
      <div className="absolute inset-x-[9%] bottom-[4%] top-[16%] rounded-[34%] bg-gradient-to-b from-white to-slate-200 shadow-[inset_0_-6px_12px_rgba(0,0,0,.12),0_10px_30px_-6px_rgba(34,197,94,.55)]">
        {/* visor */}
        <div className="absolute inset-x-[11%] top-[16%] bottom-[18%] overflow-hidden rounded-[30%] bg-gradient-to-b from-[#0b1f3a] to-[#04101f]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.18),transparent_45%)]" />
          {/* eyes */}
          {[28, 72].map((left) => (
            <div key={left} className="absolute top-[24%] h-[42%] w-[24%] -translate-x-1/2" style={{ left: `${left}%`, animation: "blink 4.5s infinite", transformOrigin: "center" }}>
              <div className="absolute inset-0 rounded-full bg-white shadow-[0_0_10px_rgba(74,222,128,.6)]" />
              <div
                className="absolute left-1/2 top-1/2 h-[58%] w-[58%] rounded-full bg-[#04101f] transition-transform duration-75 ease-out"
                style={{ transform: `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))` }}
              >
                <span className="absolute right-[18%] top-[16%] h-[32%] w-[32%] rounded-full bg-white/90" />
              </div>
            </div>
          ))}
          {/* smile */}
          <div className="absolute bottom-[12%] left-1/2 h-[18%] w-[30%] -translate-x-1/2 rounded-b-full border-b-[3px] border-emerald-400" />
        </div>
      </div>
      {/* waving hand */}
      {waving && <div
        className="absolute -right-[16%] top-[4%] origin-bottom-left text-[length:var(--hs)]"
        style={{ ["--hs" as string]: `${size * 0.32}px`, animation: "wave 1.6s ease-in-out 2" }}
        aria-hidden
      >
        👋
      </div>}
    </div>
  );
}

export default function Chatbot({ cfg }: { cfg: ChatCfg }) {
  const [open, setOpen] = useState(false);
  const [bubbles, setBubbles] = useState<number>(0);
  const [hideBubbles, setHideBubbles] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [waving, setWaving] = useState(false);
  const botRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // restore conversation
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("abp-chat");
      if (saved) setMsgs(JSON.parse(saved));
      if (sessionStorage.getItem("abp-chat-bubbles") === "0") setHideBubbles(true);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem("abp-chat", JSON.stringify(msgs.slice(-30)));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  // greeting bubbles on page load
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setWaving(true), 700));
    cfg.greetings.forEach((_, i) => timers.push(setTimeout(() => setBubbles(i + 1), 1300 + i * 1900)));
    timers.push(setTimeout(() => setWaving(false), 4200));
    if (window.innerWidth < 640) {
      timers.push(setTimeout(() => setHideBubbles(true), 1300 + cfg.greetings.length * 1900 + 4500));
    }
    return () => timers.forEach(clearTimeout);
  }, [cfg.greetings]);

  // eyes follow the mouse cursor (or touch)
  useEffect(() => {
    let raf = 0;
    const move = (cx: number, cy: number) => {
      const el = botRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = cx - (r.left + r.width / 2);
      const dy = cy - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setLook({ x: (dx / d) * k, y: (dy / d) * k }));
    };
    const onMouse = (e: MouseEvent) => move(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => e.touches[0] && move(e.touches[0].clientX, e.touches[0].clientY);
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchstart", onTouch);
      cancelAnimationFrame(raf);
    };
  }, []);

  const send = useCallback(
    async (text: string) => {
      const t = text.trim();
      if (!t || busy) return;
      const next: Msg[] = [...msgs, { role: "user", content: t }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
        const j = await res.json();
        await new Promise((r) => setTimeout(r, 350));
        setMsgs((m) => [...m, { role: "assistant", content: j.reply || "Sorry, something went wrong." }]);
      } catch {
        setMsgs((m) => [...m, { role: "assistant", content: "I couldn't connect just now. Please try again or call us." }]);
      } finally {
        setBusy(false);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
    },
    [msgs, busy]
  );

  const openChat = (prefill?: string) => {
    setOpen(true);
    setHideBubbles(true);
    try {
      sessionStorage.setItem("abp-chat-bubbles", "0");
    } catch {}
    if (prefill) send(prefill);
    else setTimeout(() => inputRef.current?.focus(), 250);
  };

  if (!cfg.enabled) return null;

  const showBubbles = !open && !hideBubbles && bubbles > 0;

  return (
    <div data-theme="dark" className="fixed bottom-4 right-4 z-[70] flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* chat panel */}
      <div
        className={`mb-4 flex w-[calc(100vw-2rem)] max-w-[390px] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#061226]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] backdrop-blur-xl transition-all duration-300 ${
          open ? "pointer-events-auto h-[min(600px,calc(100dvh-140px))] scale-100 opacity-100" : "pointer-events-none h-0 scale-90 opacity-0"
        }`}
        role="dialog"
        aria-label={`${cfg.name} chat`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-emerald-500/20 to-teal-500/10 px-4 py-3">
          <div className="scale-[.55] -m-3">
            <Robot size={64} look={{ x: -0.3, y: 0.4 }} />
          </div>
          <div className="flex-1">
            <p className="font-display font-semibold text-white">{cfg.name}</p>
            <p className="flex items-center gap-1.5 text-xs text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Publishing assistant · online
            </p>
          </div>
          <button onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full text-slate-300 hover:bg-white/10" aria-label="Minimize chat">
            <Minus className="h-4 w-4" />
          </button>
        </div>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {cfg.greetings.map((g, i) => (
            <div key={"g" + i} className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-2.5 text-[14.5px] leading-relaxed text-slate-200">
              {render(g)}
            </div>
          ))}
          {msgs.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-emerald-400 to-teal-500 px-4 py-2.5 text-[14.5px] font-medium text-[#03140a] pop-in">
                {m.content}
              </div>
            ) : (
              <div key={i} className="max-w-[88%] rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-2.5 text-[14.5px] leading-relaxed text-slate-200 pop-in">
                {render(m.content)}
              </div>
            )
          )}
          {busy && (
            <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-md bg-white/[0.06] px-4 py-3.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-emerald-300" style={{ animation: `typing 1.2s ${i * 0.15}s infinite` }} />
              ))}
            </div>
          )}
          {msgs.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {cfg.quickReplies.map((q) => (
                <button key={q} onClick={() => send(q)} className="rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-3.5 py-1.5 text-[13px] text-emerald-200 transition hover:bg-emerald-400/20">
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={800}
            placeholder="Ask about your book..."
            className="flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-emerald-400/50"
            aria-label="Message"
          />
          <button disabled={busy || !input.trim()} className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-[#03140a] transition disabled:opacity-40" aria-label="Send">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </form>
      </div>

      {/* greeting bubbles */}
      {showBubbles && (
        <div className="mb-3 mr-1 flex max-w-[250px] flex-col items-end gap-2 sm:mr-2 sm:max-w-[290px]">
          {cfg.greetings.slice(0, bubbles).map((g, i) => (
            <div key={i} className="pop-in relative rounded-2xl rounded-br-md bg-white px-3.5 py-2.5 text-[13.5px] sm:px-4 sm:py-3 sm:text-[14.5px] font-medium leading-snug text-[#061226] shadow-[0_15px_40px_-10px_rgba(0,0,0,.6)]">
              {i === 0 && (
                <button
                  onClick={() => {
                    setHideBubbles(true);
                    try {
                      sessionStorage.setItem("abp-chat-bubbles", "0");
                    } catch {}
                  }}
                  className="absolute -left-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#0b1f3a] text-white shadow"
                  aria-label="Dismiss"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
              <button onClick={() => openChat()} className="text-left">
                {g}
              </button>
            </div>
          ))}
          {bubbles >= cfg.greetings.length && (
            <div className="pop-in hidden flex-wrap justify-end gap-1.5 sm:flex">
              {cfg.quickReplies.slice(0, 4).map((q) => (
                <button key={q} onClick={() => openChat(q)} className="rounded-full border border-emerald-400/40 bg-[#061226]/90 px-3 py-1.5 text-xs text-emerald-200 backdrop-blur transition hover:bg-emerald-400 hover:text-[#03140a]">
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* scroll to top — sits right above the bot */}
      {!open && (
        <div className="flex w-[54px] justify-center sm:w-[64px]">
          <ScrollTop inline />
        </div>
      )}

      {/* robot launcher */}
      <button
        ref={botRef}
        onClick={() => (open ? setOpen(false) : openChat())}
        className="group relative grid place-items-center rounded-full p-1 transition hover:scale-105"
        style={{ animation: "bob 3.2s ease-in-out infinite" }}
        aria-label={open ? "Close chat" : `Chat with ${cfg.name}`}
      >
        <span className="absolute inset-2 rounded-full bg-emerald-400/30 blur-xl transition group-hover:bg-emerald-400/50" />
        {!open && <span className="absolute inset-3 rounded-full border border-emerald-400/50" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />}
        <span className="relative">
          <span className="block sm:hidden">
            <Robot size={46} look={open ? { x: -0.6, y: -0.8 } : look} waving={waving} />
          </span>
          <span className="hidden sm:block">
            <Robot size={56} look={open ? { x: -0.6, y: -0.8 } : look} waving={waving} />
          </span>
        </span>
        {!open && msgs.length === 0 && bubbles > 0 && hideBubbles && (
          <span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-red-500 text-[9px] font-bold text-white">1</span>
        )}
      </button>
    </div>
  );
}
