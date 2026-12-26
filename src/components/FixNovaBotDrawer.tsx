"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import {
  INITIAL_BOT_CONTEXT,
  INITIAL_QUICK_REPLIES,
  analyzeTvMessage,
  type BotContext,
  type ComponentDiagnosisKey,
} from "@/lib/fixnovabot-engine";
import {
  ArrowLeftIcon,
  BotOrbIcon,
  CloseIcon,
  SendIcon,
  ShieldBanIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./icons";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  diagnosisKey?: ComponentDiagnosisKey;
  diagnosisLabel?: string;
  canRepair?: boolean;
  handoffSummary?: string;
  quickReplies?: string[];
  showDirectContact?: boolean;
}

interface FixNovaBotDrawerProps {
  open: boolean;
  onClose: () => void;
}

function renderBoldSegments(line: string, lineKey: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={`${lineKey}-${i}`} className="font-semibold text-[#F4F3F1]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${lineKey}-${i}`}>{part}</span>;
  });
}

function SafeMessageText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) =>
        line.trim() === "" ? (
          <div key={idx} className="h-1" />
        ) : (
          <p key={idx} className="leading-6">
            {renderBoldSegments(line, String(idx))}
          </p>
        )
      )}
    </div>
  );
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "bot",
  text:
    "سلام! من **فیکس نوا بات** هستم — دستیار هوشمند عیب‌یابی تلویزیون (۲۴ ساعته و آنی).\n" +
    "مشکل تلویزیون را توضیح دهید تا قطعه معیوب احتمالی را تشخیص دهم.\n\n" +
    "یادآوری: خدمات فیکس نوا فقط **در محل و شهر تهران** ارائه می‌شود و شامل **تعمیر/تعویض پنل نیست**.",
  quickReplies: INITIAL_QUICK_REPLIES,
};

export default function FixNovaBotDrawer({ open, onClose }: FixNovaBotDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [context, setContext] = useState<BotContext>(INITIAL_BOT_CONTEXT);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, open]);

  if (!open) return null;

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim().slice(0, 320);
    if (!trimmed) return;

    const userMsgId = nextIdRef.current++;
    const botMsgId = nextIdRef.current++;

    const userMsg: ChatMessage = {
      id: `u-${userMsgId}`,
      role: "user",
      text: trimmed,
    };

    const result = analyzeTvMessage(trimmed, context);
    const botMsg: ChatMessage = {
      id: `b-${botMsgId}`,
      role: "bot",
      text: result.reply,
      diagnosisKey: result.diagnosisKey,
      diagnosisLabel: result.diagnosisLabel,
      canRepair: result.canRepair,
      handoffSummary: result.handoffSummary,
      quickReplies: result.quickReplies,
      showDirectContact: result.showDirectContact,
    };

    setContext(result.nextContext);
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleHandoff = (summary: string) => {
    window.dispatchEvent(
      new CustomEvent("fixnova:prefill-fault", { detail: { text: summary } })
    );
    onClose();
    window.setTimeout(() => {
      const formEl = document.getElementById("request-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setContext(INITIAL_BOT_CONTEXT);
    setInput("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-end sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fixnovabot-title"
    >
      <div
        className="absolute inset-0 bg-[#0A0A0E]/65 backdrop-blur-[3px]"
        onClick={onClose}
      />

      <div className="glass-dock relative z-10 flex h-[86svh] w-full flex-col overflow-hidden rounded-t-[28px] sm:h-[620px] sm:max-h-[85svh] sm:w-[410px] sm:rounded-[28px]">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FFA069]/35 bg-[#FFA069]/15 text-[#FFA069]">
              <BotOrbIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 id="fixnovabot-title" className="text-sm font-bold text-[#F4F3F1]">
                فیکس نوا بات
              </h2>
              <p className="flex items-center gap-1.5 text-[11px] text-[#9E9EA8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFA069]" />
                <span>عیب‌یابی فوری بدون نیاز به اینترنت خارجی</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-[#9E9EA8] transition-colors hover:border-white/20 hover:text-[#F4F3F1] cursor-pointer"
            >
              شروع مجدد
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن فیکس نوا بات"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9E9EA8] transition-colors hover:border-white/25 hover:text-[#F4F3F1] cursor-pointer"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === "user" ? "items-start" : "items-end"
              }`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] ${
                  msg.role === "user"
                    ? "rounded-tr-sm border border-[#FFA069]/35 bg-[#FFA069]/18 text-[#F4F3F1]"
                    : "rounded-tl-sm border border-white/[0.08] bg-white/[0.045] text-[#C8C8D2]"
                }`}
              >
                {msg.diagnosisLabel && (
                  <div
                    className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      msg.canRepair === false
                        ? "border border-[#FFA069]/35 bg-[#FFA069]/14 text-[#FFB082]"
                        : "border border-[#FFA069]/30 bg-[#FFA069]/10 text-[#FFA069]"
                    }`}
                  >
                    {msg.canRepair === false && <ShieldBanIcon className="h-3 w-3" />}
                    <span>{msg.diagnosisLabel}</span>
                  </div>
                )}

                <SafeMessageText text={msg.text} />

                {/* Form Handoff CTA for repairable diagnoses */}
                {msg.canRepair && msg.handoffSummary && (
                  <button
                    type="button"
                    onClick={() => handleHandoff(msg.handoffSummary!)}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FFA069] px-3.5 py-2 text-xs font-bold text-[#121216] transition-colors hover:bg-[#FFB082] cursor-pointer"
                  >
                    <span>ثبت درخواست تعمیر همین ایراد</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </button>
                )}

                {/* Quick Messenger Links */}
                {msg.showDirectContact && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <a
                      href={SITE_CONFIG.messengers.whatsappBase}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#F4F3F1] hover:border-[#FFA069]/35"
                    >
                      <WhatsAppIcon className="h-3 w-3 text-[#FFA069]" />
                      <span>واتساپ</span>
                    </a>
                    <a
                      href={SITE_CONFIG.messengers.telegramBase}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#F4F3F1] hover:border-[#FFA069]/35"
                    >
                      <TelegramIcon className="h-3 w-3 text-[#FFA069]" />
                      <span>تلگرام</span>
                    </a>
                    <span
                      dir="ltr"
                      className="font-latin inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-[#9E9EA8]"
                    >
                      {SITE_CONFIG.phoneLocal}
                    </span>
                  </div>
                )}
              </div>

              {/* Quick reply symptom chips */}
              {msg.role === "bot" && msg.quickReplies && msg.quickReplies.length > 0 && (
                <div className="mt-2 flex flex-wrap justify-end gap-1.5">
                  {msg.quickReplies.map((chip) => (
                    <button
                      key={`${msg.id}-${chip}`}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      className="rounded-xl border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-[11px] text-[#B8B8C4] transition-colors hover:border-[#FFA069]/40 hover:bg-[#FFA069]/10 hover:text-[#F4F3F1] cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="border-t border-white/[0.08] bg-[#121216]/75 p-3 sm:p-4"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              maxLength={320}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="علامت تلویزیون را بنویسید..."
              aria-label="پیام برای فیکس نوا بات"
              className="glass-input flex-1 rounded-2xl px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              aria-label="ارسال پیام"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFA069] text-[#121216] transition-transform hover:scale-105 hover:bg-[#FFB082] active:scale-95 cursor-pointer"
            >
              <SendIcon className="h-4 w-4 -rotate-90" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
