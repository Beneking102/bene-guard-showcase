import data from "@/data/demo.json";

export type Severity = "critical" | "high" | "medium" | "low";

export interface Finding {
  severity: Severity;
  /** CVE number, header name or kind of secret */
  id: string;
  text: string;
  url?: string;
}

export interface MarkedLine {
  /** Counted from 0 */
  line: number;
  counts: Partial<Record<Severity, number>>;
  /** The most severe findings, `counts` holds the full number */
  items: Finding[];
}

export interface Source {
  code: string;
  lines: MarkedLine[];
}

export interface DemoFile extends Source {
  name: string;
  /** The same file after all quick fixes */
  fixed?: Source;
}

/** What the extension really reported for the demo project in this repository. */
export const DEMO = data as { version: string; date: string; grade: string; total: number; files: DemoFile[] };

export const SEVERITIES: Severity[] = ["critical", "high", "medium", "low"];

export const countOf = (lines: MarkedLine[]) =>
  lines.reduce((sum, { counts }) => sum + SEVERITIES.reduce((inner, severity) => inner + (counts[severity] ?? 0), 0), 0);

/** The line to show first: the most severe one, of those the one with the most problems. */
export function firstLine({ lines }: Source): number {
  const rank = (line: MarkedLine) => SEVERITIES.indexOf(worstOf(line)) * 1000 - countOf([line]);
  return [...lines].sort((a, b) => rank(a) - rank(b))[0]!.line;
}

export const worstOf = ({ counts }: MarkedLine): Severity => SEVERITIES.find((severity) => counts[severity]) ?? "low";
