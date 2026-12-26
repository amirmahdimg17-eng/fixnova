"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SITE_CONFIG } from "@/data/site";
import {
  buildTelegramUrl,
  buildWhatsAppUrl,
} from "@/lib/persian";
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  MessageCircleIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./icons";

interface MessengerModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function MessengerModal({
  open,
  message,
  onClose,
}: MessengerModalProps) {
  const [toast, setToast] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!copiedPhone) return;
    const timer = window.setTimeout(() => setCopiedPhone(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedPhone]);

  if (!open || typeof document === "undefined") return null;

  const waUrl = buildWhatsAppUrl(message);
  const tgUrl = buildTelegramUrl(message);

  const handleCopyPhone = async () => {
    const ok = await copyToClipboard(SITE_CONFIG.phoneLocal);
    if (ok) {
      setCopiedPhone(true);
      setToast("شماره پشتیبانی ۰۹۹۰۵۴۲۴۸۸۶ کپی شد.");
    }
  };

  const handleTelegramClick = async () => {
    const ok = await copyToClipboard(message);
    if (ok) {
      setToast("متن درخواست کپی شد؛ اگر خودکار درج نشد در تلگرام Paste کنید.");
    }
  };

  const handleCopyAndOpen = async (messengerName: string, url: string) => {
    const ok = await copyToClipboard(message);
    setToast(
      ok
        ? `متن درخواست با موفقیت کپی شد — در ${messengerName} به ${SITE_CONFIG.phoneLocal} ارسال کنید.`
        : `لطفاً متن زیر را کپی و در ${messengerName} به ${SITE_CONFIG.phoneLocal} ارسال کنید.`
    );
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    const ok = await copyToClipboard(message);
    if (ok) {
      setToast("متن درخواست با موفقیت کپی شد");
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="messenger-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0A0A0E]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="glass-dock relative z-10 w-full max-w-lg rounded-3xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="messenger-modal-title"
              className="text-lg font-bold text-[#F4F3F1]"
            >
              ارسال درخواست تعمیر
            </h3>
            <p className="mt-1 text-xs leading-6 text-[#9E9EA8]">
              پیام‌رسان دلخواه خود را برای ارسال فوری به شماره پشتیبانی فیکس نوا انتخاب کنید.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره ارسال درخواست"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9E9EA8] transition-colors hover:border-white/25 hover:text-[#F4F3F1] cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* One-tap phone copy pill */}
        <div className="glass-panel mt-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex flex-col">
            <span className="text-[11px] text-[#9E9EA8]">شماره رسمی پشتیبانی (همه پیام‌رسان‌ها)</span>
            <span dir="ltr" className="font-latin text-base font-bold tracking-wider text-[#F4F3F1]">
              {SITE_CONFIG.phoneLocal}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyPhone}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFA069]/30 bg-[#FFA069]/12 px-3 py-1.5 text-xs font-semibold text-[#FFB082] transition-colors hover:bg-[#FFA069]/20 cursor-pointer"
          >
            {copiedPhone ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
            <span>{copiedPhone ? "کپی شد" : "کپی شماره"}</span>
          </button>
        </div>

        {/* Messenger buttons */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-[#FFA069]/35 bg-[#FFA069]/14 px-4 py-3.5 text-sm font-bold text-[#F4F3F1] transition-colors hover:bg-[#FFA069]/24"
          >
            <span className="flex items-center gap-2.5">
              <span className="icon-tactile text-[#FFA069]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>واتساپ (WhatsApp)</span>
            </span>
            <span className="text-[11px] font-medium text-[#FFB082]">مستقیم</span>
          </a>

          <a
            href={tgUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTelegramClick}
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm font-bold text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:bg-white/[0.08]"
          >
            <span className="flex items-center gap-2.5">
              <span className="icon-tactile text-[#FFA069]">
                <TelegramIcon className="h-5 w-5" />
              </span>
              <span>تلگرام (Telegram)</span>
            </span>
            <span className="text-[11px] font-medium text-[#9E9EA8]">مستقیم + کپی</span>
          </a>

          <button
            type="button"
            onClick={() => handleCopyAndOpen("بله", SITE_CONFIG.messengers.baleUrl)}
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm font-bold text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:bg-white/[0.08] cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <span className="icon-tactile text-[#FFA069]">
                <MessageCircleIcon className="h-5 w-5" />
              </span>
              <span>بله (Bale)</span>
            </span>
            <span className="text-[11px] font-medium text-[#9E9EA8]">کپی و باز کردن</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopyAndOpen("ایتا", SITE_CONFIG.messengers.eitaaUrl)}
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm font-bold text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:bg-white/[0.08] cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <span className="icon-tactile text-[#FFA069]">
                <MessageCircleIcon className="h-5 w-5" />
              </span>
              <span>ایتا (Eitaa)</span>
            </span>
            <span className="text-[11px] font-medium text-[#9E9EA8]">کپی و باز کردن</span>
          </button>
        </div>

        {/* Summary preview */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-medium text-[#9E9EA8]">پیش‌نمایش متن درخواست</span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FFA069] hover:text-[#FFB082] cursor-pointer"
            >
              <CopyIcon className="h-3 w-3" />
              <span>کپی کامل متن</span>
            </button>
          </div>
          <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/[0.08] bg-[#0F0F13]/85 p-3 font-sans text-xs leading-6 text-[#C9C9D2]">
            {message}
          </pre>
        </div>

        {/* Glass toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-center gap-2 rounded-2xl border border-[#FFA069]/35 bg-[#FFA069]/15 px-3.5 py-2.5 text-xs font-medium text-[#F4F3F1]"
          >
            <CheckIcon className="h-4 w-4 shrink-0 text-[#FFA069]" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
