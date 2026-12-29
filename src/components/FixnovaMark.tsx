import { useId } from "react";

interface FixnovaMarkProps {
  className?: string;
  framed?: boolean;
}

/**
 * Custom Fixnova geometric SVG brand mark (matches public/logo.svg & Android launcher icon).
 * Renders inline at 0ms with zero network latency and zero broken path risk on any host.
 */
export function FixnovaMark({
  className = "h-10 w-10",
  framed = false,
}: FixnovaMarkProps) {
  const uid = useId().replace(/:/g, "");
  const whiteGrad = `fn-w-${uid}`;
  const orangeGrad = `fn-o-${uid}`;
  const sparkGrad = `fn-s-${uid}`;

  const glyph = (
    <>
      <defs>
        <linearGradient
          id={whiteGrad}
          x1="158"
          y1="126"
          x2="342"
          y2="386"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FCFBF9" />
          <stop offset="100%" stopColor="#E4E2DD" />
        </linearGradient>
        <linearGradient
          id={orangeGrad}
          x1="234"
          y1="228"
          x2="346"
          y2="278"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFC29C" />
          <stop offset="55%" stopColor="#FFA069" />
          <stop offset="100%" stopColor="#F08246" />
        </linearGradient>
        <linearGradient
          id={sparkGrad}
          x1="286"
          y1="296"
          x2="358"
          y2="378"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFD2B5" />
          <stop offset="100%" stopColor="#FF9256" />
        </linearGradient>
      </defs>
      <g transform="translate(8 0)">
        <path
          d="M148 164C148 143.013 165.013 126 186 126H334C347.255 126 358 136.745 358 150V154C358 167.255 347.255 178 334 178H216C207.163 178 200 185.163 200 194V362C200 374.15 190.15 384 178 384H170C157.85 384 148 374.15 148 362V164Z"
          fill={`url(#${whiteGrad})`}
        />
        <rect
          x="224"
          y="226"
          width="110"
          height="50"
          rx="18"
          fill={`url(#${orangeGrad})`}
        />
        <path
          d="M312 298C315.4 323.6 326.4 334.6 352 338C326.4 341.4 315.4 352.4 312 378C308.6 352.4 297.6 341.4 272 338C297.6 334.6 308.6 323.6 312 298Z"
          fill={`url(#${sparkGrad})`}
        />
      </g>
    </>
  );

  if (framed) {
    return (
      <span
        className={`fixnova-mark-frame inline-flex shrink-0 items-center justify-center rounded-[28%] border border-white/[0.12] bg-[#16161C]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_28px_-10px_rgba(255,160,105,0.34)] ${className}`}
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          aria-hidden="true"
          className="h-[84%] w-[84%]"
        >
          {glyph}
        </svg>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {glyph}
    </svg>
  );
}
