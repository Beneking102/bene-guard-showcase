import type { Severity } from "@/lib/demo";

export const SEVERITY: Record<Severity, { label: string; dot: string; text: string; wave: string }> = {
  critical: { label: "Critical", dot: "bg-critical", text: "text-critical", wave: "decoration-critical" },
  high: { label: "High", dot: "bg-high", text: "text-high", wave: "decoration-high" },
  medium: { label: "Medium", dot: "bg-medium", text: "text-medium", wave: "decoration-medium" },
  low: { label: "Low", dot: "bg-low", text: "text-low", wave: "decoration-low" },
};

export const plural = (count: number, one: string) => `${count.toLocaleString("en")} ${one}${count === 1 ? "" : "s"}`;
