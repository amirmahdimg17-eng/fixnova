import type { SVGProps } from "react";
import type { FaultIconKey } from "@/data/faults";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ className = "w-5 h-5", children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
    </BaseIcon>
  );
}

export function TvIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2.5" y="4.5" width="19" height="13" rx="2.5" />
      <path d="M8.5 20.5h7" />
      <path d="M12 17.5v3" />
    </BaseIcon>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.6-.6-.6-2.6 2.4-2Z" />
    </BaseIcon>
  );
}

export function ClipboardIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="5" y="4" width="14" height="17" rx="2.5" />
      <path d="M9 4.5h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v.5a1 1 0 0 0 1 1Z" />
      <path d="M9 11h6M9 15h4" />
    </BaseIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s7-6.1 7-11.2a7 7 0 1 0-14 0C5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </BaseIcon>
  );
}

export function HelpCircleIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.8-2.4 2.2-2.4 3.6" />
      <circle cx="12" cy="16.9" r="0.6" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
      <path d="M19 16.5v3M17.5 18h3" />
    </BaseIcon>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.6 7.5 9.9 4.3-1.3 7.5-5.3 7.5-9.9V6.2L12 3Z" />
      <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
    </BaseIcon>
  );
}

export function ShieldBanIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.6 7.5 9.9 4.3-1.3 7.5-5.3 7.5-9.9V6.2L12 3Z" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </BaseIcon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m6 9 6 6 6-6" />
    </BaseIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </BaseIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.4 3.5h2.9l1.4 3.7-1.9 1.9a13.2 13.2 0 0 0 6.1 6.1l1.9-1.9 3.7 1.4v2.9a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.4 5.7a2 2 0 0 1 2-2.2Z" />
    </BaseIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </BaseIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </BaseIcon>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m21 3-9.5 18-2.4-7.6L1.5 11 21 3Z" />
      <path d="M21 3 9.1 13.4" />
    </BaseIcon>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </BaseIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </BaseIcon>
  );
}

export function BotOrbIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3v3" />
      <rect x="5" y="7" width="14" height="11" rx="4" />
      <circle cx="9.6" cy="12.4" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14.4" cy="12.4" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9.5 21h5" />
    </BaseIcon>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3.2a8.6 8.6 0 0 0-7.4 13L3.5 20.5l4.4-1.1A8.6 8.6 0 1 0 12 3.2Z" />
      <path d="M9.2 9.2c.2 1.8 2.4 4.2 4.6 5.1l1.2-1.1c.3-.3.7-.3 1-.1l1.4.9c.3.2.4.7.1 1a2.7 2.7 0 0 1-2.5.8c-2.6-.7-5.5-3.6-6.2-6.2a2.7 2.7 0 0 1 .8-2.5c.3-.3.8-.2 1 .1l.9 1.4c.2.3.2.7-.1 1l-1.2.6" />
    </BaseIcon>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M21 4 3 11.2l5.8 2 2 6 3.1-3.3 4.6 3.3L21 4Z" />
      <path d="m8.8 13.2 8.7-5.6-6.7 8.3" />
    </BaseIcon>
  );
}

export function MessageCircleIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" />
    </BaseIcon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v11" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M5 19.5h14" />
    </BaseIcon>
  );
}

export function NewspaperIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 5.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13Z" />
      <path d="M8.5 8h7" />
      <path d="M8.5 12h7" />
      <path d="M8.5 16h4" />
    </BaseIcon>
  );
}

export function FaultIcon({ icon, className = "w-5 h-5" }: { icon: FaultIconKey; className?: string }) {
  switch (icon) {
    case "backlight":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
        </BaseIcon>
      );
    case "power":
      return (
        <BaseIcon className={className}>
          <path d="M12 3v8" />
          <path d="M7.3 5.6a7.5 7.5 0 1 0 9.4 0" />
        </BaseIcon>
      );
    case "mainboard":
      return (
        <BaseIcon className={className}>
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <path d="M10 3v3.5M14 3v3.5M10 17.5V21M14 17.5V21M3 10h3.5M3 14h3.5M17.5 10H21M17.5 14H21" />
          <rect x="10" y="10" width="4" height="4" rx="0.8" />
        </BaseIcon>
      );
    case "tcon":
      return (
        <BaseIcon className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M12 5v14" />
          <path d="M7 9.5h2M7 13h2M15 9.5h2M15 13h2" strokeDasharray="1.5 1.5" />
        </BaseIcon>
      );
    case "audio":
      return (
        <BaseIcon className={className}>
          <path d="M5 9.5h3.8L13.5 5v14l-4.7-4.5H5v-5Z" />
          <path d="M17 9a4.2 4.2 0 0 1 0 6" />
          <path d="M19.6 6.6a7.6 7.6 0 0 1 0 10.8" />
        </BaseIcon>
      );
    case "blink":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
          <path d="M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9" />
          <path d="M4.6 19.4a10.5 10.5 0 0 1 0-14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8" />
        </BaseIcon>
      );
    case "restart":
      return (
        <BaseIcon className={className}>
          <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
          <path d="M4.5 4.5V9H9" />
        </BaseIcon>
      );
  }
}

export function BrandBadgeMark({ slug }: { slug: string }) {
  const monoMap: Record<string, string> = {
    samsung: "S",
    lg: "LG",
    sony: "SN",
    xvision: "XV",
    snowa: "SW",
    gplus: "G+",
    tcl: "TCL",
    daewoo: "DW",
    philips: "PH",
    panasonic: "PN",
  };
  const label = monoMap[slug] ?? "TV";
  return (
    <span className="font-latin inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[11px] font-bold tracking-wider text-[#F4F3F1] transition-colors group-hover:border-[#FFA069]/40 group-hover:text-[#FFA069]">
      {label}
    </span>
  );
}
