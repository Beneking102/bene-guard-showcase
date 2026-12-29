export type TokenKind = "plain" | "comment" | "text" | "word" | "number";

export interface Token {
  kind: TokenKind;
  text: string;
}

const PATTERN =
  /(?<comment>\/\*.*?\*\/|\/\/.*|#.*)|(?<text>'[^']*'|"[^"]*")|(?<word>\b(?:const|async|await|return|true|false|require)\b)|(?<number>\b\d[\d.]*\b)/g;

/** Splits one line of code into parts for colouring. Enough for the four demo files. */
export function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let end = 0;
  for (const match of line.matchAll(PATTERN)) {
    if (match.index > end) tokens.push({ kind: "plain", text: line.slice(end, match.index) });
    const kind = (["comment", "text", "word", "number"] as const).find((name) => match.groups?.[name] !== undefined) ?? "plain";
    tokens.push({ kind, text: match[0] });
    end = match.index + match[0].length;
  }
  if (end < line.length) tokens.push({ kind: "plain", text: line.slice(end) });
  return tokens;
}
