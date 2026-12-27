export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const IS_CAPACITOR_BUILD = process.env.NEXT_PUBLIC_IS_CAPACITOR === "true";

/**
 * Resolves internal paths for both GitHub Pages (basePath: "/fixnova")
 * and Capacitor Android static export (no basePath, html5mode requires explicit index.html
 * so directory routes like /brands/samsung/ don't fall back to /index.html).
 */
export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  if (IS_CAPACITOR_BUILD) {
    if (normalized === "/") return "/index.html";
    if (normalized.endsWith("/")) return `${normalized}index.html`;
    return normalized;
  }

  if (!BASE_PATH) return normalized;
  if (normalized === "/") return `${BASE_PATH}/`;
  return `${BASE_PATH}${normalized}`;
}
