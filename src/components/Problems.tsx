import { SEVERITY, plural } from "@/components/severity";
import { External } from "@/components/SiteFrame";
import { countOf, type MarkedLine } from "@/lib/demo";

interface Fix {
  done: boolean;
  /** How many problems the quick fixes solve */
  count: number;
  apply: () => void;
  undo: () => void;
}

/** The problems of the selected line, as the editor lists them below the code. */
export function Problems({ line, code, fix }: { line: MarkedLine; code: string; fix?: Fix }) {
  const count = countOf([line]);
  const hidden = count - line.items.length;
  // `"lodash": "4.17.11"` and `Django==2.2.0` name the package of the line
  const [, name, version] = /^\s*"?([\w.-]+)"?(?:: "|==)([\d.]+)/.exec(code) ?? [];

  return (
    <div className="flex flex-col gap-5 bg-surface/60 p-5 sm:p-7">
      <h2 className="font-sans text-lg font-semibold">
        {plural(count, "problem")} {name ? <>in {name} {version}</> : <>in line {line.line + 1}</>}
      </h2>
      <ul key={line.line} className="space-y-5" aria-live="polite">
        {line.items.map((item) => (
          <li key={item.id} className="arrive">
            <p className="flex flex-wrap items-center gap-x-2.5 text-sm">
              <span className={`size-2 rounded-full ${SEVERITY[item.severity].dot}`} />
              <span className={SEVERITY[item.severity].text}>{SEVERITY[item.severity].label}</span>
              {item.url ? <External href={item.url} className="link inline-flex min-h-6 items-center">{item.id}</External> : <span className="text-soft">{item.id}</span>}
            </p>
            <p className="mt-1 leading-relaxed break-words">{item.text}</p>
          </li>
        ))}
      </ul>
      {hidden > 0 && <p className="text-sm text-soft">In the editor you also see the other {hidden}.</p>}
      {fix && (
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-ember/9 p-4">
          <p className="min-w-48 flex-1 text-sm leading-relaxed">
            {fix.done
              ? "The remaining rule needs your decision: which sites may read the answers?"
              : `The light bulb in the editor solves ${plural(fix.count, "problem")} of this file.`}
          </p>
          <button type="button" className={`action ${fix.done ? "action-quiet" : "action-main"}`} onClick={fix.done ? fix.undo : fix.apply}>
            {fix.done ? "Undo" : "Apply quick fixes"}
          </button>
        </div>
      )}
    </div>
  );
}
