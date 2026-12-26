import { safeJsonLdStringify } from "@/lib/persian";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json">{safeJsonLdStringify(data)}</script>;
}
