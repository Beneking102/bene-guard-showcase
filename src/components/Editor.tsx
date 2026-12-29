import { useState, type KeyboardEvent } from "react";
import { LogoMark } from "@/components/Logo";
import { Problems } from "@/components/Problems";
import { SEVERITY, plural } from "@/components/severity";
import { countOf, DEMO, firstLine, worstOf, type DemoFile, type MarkedLine } from "@/lib/demo";
import { tokenize, type TokenKind } from "@/lib/highlight";

const COLORS: Record<TokenKind, string> = {
  plain: "",
  comment: "text-soft/75 italic",
  text: "text-[#f3c9a6]",
  word: "text-[#f29bb8]",
  number: "text-[#f3c9a6]",
};

/** The light passes over the lines from top to bottom, each group of lines appears a little later. */
const DELAYS = ["delay-100", "delay-200", "delay-300", "delay-400", "delay-500", "delay-600", "delay-700", "delay-800"];

function CodeLine({ text, number, mark, delay, selected, onSelect }: {
  text: string;
  number: number;
  mark?: MarkedLine;
  delay: string;
  selected: boolean;
  onSelect: () => void;
}) {
  const indent = /^\s*/.exec(text)?.[0] ?? "";
  const content = tokenize(text.slice(indent.length)).map((token, index) => (
    <span key={index} className={COLORS[token.kind]}>{token.text}</span>
  ));
  const gutter = <span className="inline-block w-10 shrink-0 pr-4 text-right text-soft/80 select-none sm:w-12">{number}</span>;
  if (!mark) return <li className="flex min-h-7 items-center">{gutter}<span className="whitespace-pre">{indent}{content}</span></li>;

  const severity = SEVERITY[worstOf(mark)];
  const count = countOf([mark]);
  return (
    <li>
      <button
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
        className={`code-mark flex min-h-7 w-full pointer-coarse:min-h-11 items-center text-left transition-colors ${selected ? "bg-ember/13" : "hover:bg-ember/7"}`}
      >
        {gutter}
        <span className="whitespace-pre">{indent}</span>
        <span className={`mark-in ${delay} whitespace-pre underline decoration-wavy decoration-[1.5px] underline-offset-[5px] ${severity.wave}`}>{content}</span>
        <span className={`mark-in ${delay} mr-3 ml-4 inline-flex items-center gap-1.5 font-sans text-xs ${severity.text}`}>
          <span className={`size-2 rounded-full ${severity.dot}`} />
          {count}<span className="sr-only"> {count === 1 ? "problem" : "problems"}, line {number}</span>
        </span>
      </button>
    </li>
  );
}

export function Editor() {
  const [fileIndex, setFileIndex] = useState(0);
  const [fixed, setFixed] = useState(false);
  const file: DemoFile = DEMO.files[fileIndex]!;
  const source = fixed && file.fixed ? file.fixed : file;
  const [selectedLine, setSelectedLine] = useState(() => firstLine(source));
  const selected = source.lines.find(({ line }) => line === selectedLine) ?? source.lines[0]!;
  const lines = source.code.split("\n");
  const total = DEMO.files.reduce((sum, item) => sum + countOf((fixed && item.fixed ? item.fixed : item).lines), 0);

  const open = (index: number) => {
    setFileIndex(index);
    const next = DEMO.files[index]!;
    setSelectedLine(firstLine(fixed && next.fixed ? next.fixed : next));
  };
  const applyFixes = (value: boolean) => {
    setFixed(value);
    setSelectedLine(firstLine(value && file.fixed ? file.fixed : file));
  };

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = (fileIndex + step + DEMO.files.length) % DEMO.files.length;
    open(index);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
  };

  return (
    <div className="panel overflow-hidden rounded-[1.5rem] shadow-[0_3rem_7rem_-3rem_rgb(255_127_143/0.35)]">
      <div role="tablist" aria-label="Files of the demo project" onKeyDown={onTabKey} className="tabs flex overflow-x-auto bg-ink/45 px-2 pt-2">
        {DEMO.files.map((item, index) => {
          const active = index === fileIndex;
          const count = countOf((fixed && item.fixed ? item.fixed : item).lines);
          return (
            <button
              key={item.name}
              type="button"
              role="tab"
              id={`tab-${index}`}
              aria-selected={active}
              aria-controls="editor-file"
              tabIndex={active ? 0 : -1}
              onClick={() => open(index)}
              className={`flex min-h-11 shrink-0 items-center gap-2.5 rounded-t-xl px-4 font-mono text-[0.8125rem] transition-colors ${active ? "bg-raised/85 text-text" : "text-soft hover:text-text"}`}
            >
              {item.name}
              <span className={`rounded-full px-2 font-sans text-xs leading-5 ${active ? "bg-ember/20 text-text" : "bg-raised/70"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div id="editor-file" role="tabpanel" aria-labelledby={`tab-${fileIndex}`} className="grid bg-raised/35 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div
          key={`${file.name}-${fixed}`}
          tabIndex={0}
          role="group"
          aria-label={`Code of ${file.name}`}
          className="relative overflow-x-auto py-5 font-mono text-[0.8125rem] leading-7 lg:min-h-[34.5rem]"
        >
          <div className="sweep" />
          <ol className="w-max min-w-full">
            {lines.map((text, index) => (
              <CodeLine
                key={index}
                text={text}
                number={index + 1}
                mark={source.lines.find(({ line }) => line === index)}
                delay={DELAYS[Math.min(DELAYS.length - 1, Math.floor((index / lines.length) * DELAYS.length))]!}
                selected={index === selected.line}
                onSelect={() => setSelectedLine(index)}
              />
            ))}
          </ol>
        </div>
        <Problems
          line={selected}
          code={lines[selected.line] ?? ""}
          fix={file.fixed && { done: fixed, count: countOf(file.lines) - countOf(file.fixed.lines), apply: () => applyFixes(true), undo: () => applyFixes(false) }}
        />
      </div>

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-ink/45 px-4 py-3 text-sm text-soft">
        <LogoMark className="size-5" />
        <span className="text-text">bene-guard: {DEMO.grade} · {plural(total, "issue")}</span>
        <span>What version {DEMO.version} reported for the demo project on {DEMO.date}</span>
      </p>
    </div>
  );
}
