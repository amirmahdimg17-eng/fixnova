"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { TV_BRAND_OPTIONS, TV_SIZES } from "@/data/site";
import {
  formatRepairSummary,
  isValidIranianMobile,
  normalizeIranianMobile,
  sanitizeInput,
} from "@/lib/persian";
import { triggerLightHaptic } from "@/lib/haptics";
import { ScrollReveal } from "./ScrollReveal";
import { CheckIcon, SendIcon, ShieldBanIcon } from "./icons";

const MessengerModal = dynamic(() => import("./MessengerModal"), {
  ssr: false,
});

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  neighborhood: string;
  size: string;
  brand: string;
  customBrand: string;
  model: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  neighborhood: "",
  size: "",
  brand: "",
  customBrand: "",
  model: "",
  description: "",
};

const TEXTAREA_MIN_HEIGHT = 96;
const TEXTAREA_MAX_HEIGHT = 320;

interface RepairFormSectionProps {
  defaultBrand?: string;
}

export function RepairFormSection({ defaultBrand = "" }: RepairFormSectionProps) {
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM,
    brand: defaultBrand,
  }));
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const resizeTextarea = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const scrollHeight = el.scrollHeight;
    const nextHeight = Math.min(
      Math.max(scrollHeight, TEXTAREA_MIN_HEIGHT),
      TEXTAREA_MAX_HEIGHT
    );
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = scrollHeight > TEXTAREA_MAX_HEIGHT ? "auto" : "hidden";
  }, []);

  // Auto-resize on mount, typing, deleting, pasting, clearing, and fixnovabot pre-fill.
  useLayoutEffect(() => {
    resizeTextarea();
  }, [form.description, resizeTextarea]);

  // Keep height accurate when viewport width changes wrapped line counts.
  useEffect(() => {
    const onResize = () => resizeTextarea();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [resizeTextarea]);

  // Listen to fault handoff from Faults cards or fixnovabot
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<{ text?: string }>;
      const incoming = sanitizeInput(custom.detail?.text ?? "", 400);
      if (!incoming) return;
      setForm((prev) => ({
        ...prev,
        description: incoming,
      }));
      setTouched((prev) => ({ ...prev, description: true }));
    };

    window.addEventListener("fixnova:prefill-fault", onPrefill);
    return () => window.removeEventListener("fixnova:prefill-fault", onPrefill);
  }, []);

  const errors = useMemo(() => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (sanitizeInput(form.firstName, 50).length < 2) {
      errs.firstName = "نام را با حداقل ۲ حرف وارد کنید.";
    }
    if (sanitizeInput(form.lastName, 60).length < 2) {
      errs.lastName = "نام خانوادگی را با حداقل ۲ حرف وارد کنید.";
    }
    if (!form.phone.trim()) {
      errs.phone = "شماره تماس الزامی است.";
    } else if (!isValidIranianMobile(form.phone)) {
      errs.phone = "شماره موبایل معتبر نیست (مثال: 09123456789).";
    }
    if (sanitizeInput(form.neighborhood, 80).length < 2) {
      errs.neighborhood = "نام محله (محدوده تهران) را وارد کنید.";
    }
    if (!form.size) {
      errs.size = "سایز تلویزیون را انتخاب کنید.";
    }
    if (!form.brand) {
      errs.brand = "برند تلویزیون را انتخاب کنید.";
    }
    if (form.brand === "سایر" && sanitizeInput(form.customBrand, 40).length < 2) {
      errs.customBrand = "نام برند را وارد کنید.";
    }
    if (sanitizeInput(form.model, 80).length < 2) {
      errs.model = "مدل تلویزیون را وارد کنید (مثال: UA55TU7000).";
    }
    if (sanitizeInput(form.description, 600).length < 8) {
      errs.description = "لطفاً شرح ایراد را کمی کامل‌تر بنویسید (حداقل ۸ کاراکتر).";
    }
    return errs;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const summaryMessage = useMemo(
    () =>
      formatRepairSummary({
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        neighborhood: form.neighborhood,
        size: form.size,
        brand: form.brand,
        customBrand: form.customBrand,
        model: form.model,
        description: form.description,
      }),
    [form]
  );

  const handleField = <K extends keyof FormState>(field: K, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const markTouched = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerLightHaptic();
    if (!isValid) {
      setTouched({
        firstName: true,
        lastName: true,
        phone: true,
        neighborhood: true,
        size: true,
        brand: true,
        customBrand: true,
        model: true,
        description: true,
      });
      return;
    }
    setModalOpen(true);
  };

  return (
    <section
      id="request-form"
      aria-labelledby="request-form-heading"
      className="cv-section mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
          ثبت سفارش سریع و مستقیم
        </span>
        <h2
          id="request-form-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F1] sm:text-3xl md:text-4xl"
        >
          فرم هوشمند درخواست تعمیر در محل (تهران)
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8] sm:text-base">
          با تکمیل دقیق فیلدها، دکمه ارسال روشن می‌شود و می‌توانید درخواست را مستقیماً در واتساپ، تلگرام، بله یا ایتا بفرستید.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.06} amount={0.1}>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel mt-10 rounded-[28px] p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* First Name */}
            <div>
              <label htmlFor="req-firstName" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                نام <span className="text-[#FFA069]">*</span>
              </label>
              <input
                id="req-firstName"
                type="text"
                autoComplete="given-name"
                maxLength={50}
                value={form.firstName}
                onChange={(e) => handleField("firstName", e.target.value)}
                onBlur={() => markTouched("firstName")}
                placeholder="مثال: علی"
                className="glass-input w-full rounded-2xl px-4 py-3 text-sm"
                aria-invalid={Boolean(touched.firstName && errors.firstName)}
              />
              {touched.firstName && errors.firstName && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="req-lastName" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                نام خانوادگی <span className="text-[#FFA069]">*</span>
              </label>
              <input
                id="req-lastName"
                type="text"
                autoComplete="family-name"
                maxLength={60}
                value={form.lastName}
                onChange={(e) => handleField("lastName", e.target.value)}
                onBlur={() => markTouched("lastName")}
                placeholder="مثال: رضایی"
                className="glass-input w-full rounded-2xl px-4 py-3 text-sm"
                aria-invalid={Boolean(touched.lastName && errors.lastName)}
              />
              {touched.lastName && errors.lastName && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.lastName}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="req-phone" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                شماره تماس (موبایل) <span className="text-[#FFA069]">*</span>
              </label>
              <input
                id="req-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                maxLength={14}
                value={form.phone}
                onChange={(e) => handleField("phone", e.target.value)}
                onBlur={() => {
                  markTouched("phone");
                  if (form.phone.trim()) {
                    handleField("phone", normalizeIranianMobile(form.phone));
                  }
                }}
                placeholder="09123456789"
                className="glass-input font-latin w-full rounded-2xl px-4 py-3 text-left text-sm tracking-wide"
                aria-invalid={Boolean(touched.phone && errors.phone)}
              />
              {touched.phone && errors.phone && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.phone}</p>
              )}
            </div>

            {/* Tehran Neighborhood */}
            <div>
              <label htmlFor="req-neighborhood" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                محله (محدوده تهران) <span className="text-[#FFA069]">*</span>
              </label>
              <input
                id="req-neighborhood"
                type="text"
                autoComplete="address-level2"
                maxLength={80}
                value={form.neighborhood}
                onChange={(e) => handleField("neighborhood", e.target.value)}
                onBlur={() => markTouched("neighborhood")}
                placeholder="مثلاً: سعادت‌آباد، پونک، تهرانپارس، پیروزی، یوسف‌آباد..."
                className="glass-input w-full rounded-2xl px-4 py-3 text-sm"
                aria-invalid={Boolean(touched.neighborhood && errors.neighborhood)}
              />
              {touched.neighborhood && errors.neighborhood && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.neighborhood}</p>
              )}
            </div>

            {/* TV Size Interactive Selector */}
            <div className="sm:col-span-2">
              <span className="mb-2 block text-xs font-semibold text-[#F4F3F1]">
                سایز تلویزیون (اینچ) <span className="text-[#FFA069]">*</span>
              </span>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="انتخاب سایز تلویزیون">
                {TV_SIZES.map((sz) => {
                  const active = form.size === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        handleField("size", sz);
                        markTouched("size");
                      }}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#FFA069]/65 bg-[#FFA069]/18 text-[#F4F3F1] shadow-[0_0_20px_-8px_rgba(255,160,105,0.65)]"
                          : "border-white/10 bg-white/[0.03] text-[#A8A8B3] hover:border-white/20 hover:text-[#F4F3F1]"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
              {touched.size && errors.size && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.size}</p>
              )}
            </div>

            {/* Brand */}
            <div>
              <label htmlFor="req-brand" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                برند تلویزیون <span className="text-[#FFA069]">*</span>
              </label>
              <select
                id="req-brand"
                value={form.brand}
                onChange={(e) => {
                  handleField("brand", e.target.value);
                  markTouched("brand");
                }}
                onBlur={() => markTouched("brand")}
                className="glass-input w-full rounded-2xl px-4 py-3 text-sm bg-[#17171C]"
                aria-invalid={Boolean(touched.brand && errors.brand)}
              >
                <option value="" className="bg-[#17171C] text-[#9E9EA8]">
                  انتخاب برند...
                </option>
                {TV_BRAND_OPTIONS.map((brand) => (
                  <option key={brand} value={brand} className="bg-[#17171C] text-[#F4F3F1]">
                    {brand}
                  </option>
                ))}
              </select>
              {touched.brand && errors.brand && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.brand}</p>
              )}
            </div>

            {/* Model */}
            <div>
              <label htmlFor="req-model" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                مدل تلویزیون <span className="text-[#FFA069]">*</span>
              </label>
              <input
                id="req-model"
                type="text"
                dir="ltr"
                maxLength={80}
                value={form.model}
                onChange={(e) => handleField("model", e.target.value)}
                onBlur={() => markTouched("model")}
                placeholder="مثال: UA55TU7000"
                className="glass-input font-latin w-full rounded-2xl px-4 py-3 text-left text-sm"
                aria-invalid={Boolean(touched.model && errors.model)}
              />
              {touched.model && errors.model && (
                <p className="mt-1.5 text-xs text-[#FFB082]">{errors.model}</p>
              )}
            </div>

            {/* Custom Brand if "سایر" selected */}
            {form.brand === "سایر" && (
              <div className="sm:col-span-2">
                <label htmlFor="req-custom-brand" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                  نام برند دلخواه <span className="text-[#FFA069]">*</span>
                </label>
                <input
                  id="req-custom-brand"
                  type="text"
                  maxLength={40}
                  value={form.customBrand}
                  onChange={(e) => handleField("customBrand", e.target.value)}
                  onBlur={() => markTouched("customBrand")}
                  placeholder="نام برند تلویزیون خود را بنویسید"
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm"
                  aria-invalid={Boolean(touched.customBrand && errors.customBrand)}
                />
                {touched.customBrand && errors.customBrand && (
                  <p className="mt-1.5 text-xs text-[#FFB082]">{errors.customBrand}</p>
                )}
              </div>
            )}

            {/* Description */}
            <div className="sm:col-span-2">
              <label htmlFor="req-desc" className="mb-1.5 block text-xs font-semibold text-[#F4F3F1]">
                توضیحات تکمیلی و شرح ایراد <span className="text-[#FFA069]">*</span>
              </label>
              <textarea
                ref={textareaRef}
                id="req-desc"
                rows={3}
                maxLength={600}
                value={form.description}
                onChange={(e) => handleField("description", e.target.value)}
                onBlur={() => markTouched("description")}
                placeholder="مثال: صدا دارد ولی صفحه کاملاً تاریک است، چراغ استندبای چشمک می‌زند..."
                className="glass-input w-full min-h-[96px] max-h-[320px] resize-none overflow-y-hidden rounded-2xl px-4 py-3 text-sm leading-7 [&::-webkit-resizer]:hidden"
                aria-invalid={Boolean(touched.description && errors.description)}
              />
              <div className="mt-1.5 flex items-center justify-between gap-2">
                {touched.description && errors.description ? (
                  <p className="text-xs text-[#FFB082]">{errors.description}</p>
                ) : (
                  <span className="text-[11px] text-[#7E7E8A]">
                    هرچه علائم را دقیق‌تر بنویسید، پیش‌برآورد و هماهنگی سریع‌تر انجام می‌شود.
                  </span>
                )}
                <span className="font-latin text-[11px] text-[#7E7E8A]">
                  {form.description.length}/600
                </span>
              </div>
            </div>
          </div>

          {/* Service boundary confirmation notice */}
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs leading-6 text-[#A8A8B3]">
            <ShieldBanIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#FFA069]" />
            <span>
              خدمات <strong className="text-[#F4F3F1]">فقط در محل و محدوده تهران</strong> انجام می‌شود و شامل تعمیر/تعویض پنل نیست.
            </span>
          </div>

          {/* Smart Button Activation */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-2 text-xs text-[#9E9EA8]">
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                  isValid
                    ? "border-[#FFA069]/60 bg-[#FFA069]/20 text-[#FFA069]"
                    : "border-white/15 bg-white/[0.04] text-[#73737E]"
                }`}
              >
                <CheckIcon className="h-3 w-3" />
              </span>
              <span>
                {isValid
                  ? "تمام فیلدها کامل است؛ آماده ارسال به پیام‌رسان."
                  : "برای فعال‌شدن دکمه، تمام فیلدهای ستاره‌دار را تکمیل کنید."}
              </span>
            </div>

            <button
              type="submit"
              className={`group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold transition-all duration-300 sm:w-auto cursor-pointer ${
                isValid
                  ? "bg-[#FFA069] text-[#121216] shadow-[0_12px_34px_-8px_rgba(255,160,105,0.75)] hover:bg-[#FFB082] hover:scale-[1.02] active:scale-[0.98]"
                  : "border border-white/12 bg-white/[0.05] text-[#8E8E99] hover:border-white/20"
              }`}
            >
              <span>درخواست تعمیر</span>
              <span className="icon-tactile">
                <SendIcon className="h-4 w-4 -rotate-90" />
              </span>
            </button>
          </div>
        </form>
      </ScrollReveal>

      {modalOpen && (
        <MessengerModal
          open={modalOpen}
          message={summaryMessage}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
