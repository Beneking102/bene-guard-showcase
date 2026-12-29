import type { ReactNode } from "react";
import { CopyCommand } from "@/components/CopyCommand";
import { Editor } from "@/components/Editor";
import { GradeScale } from "@/components/GradeScale";
import { External, SiteFrame } from "@/components/SiteFrame";
import { DEMO_URL, STORE_URL } from "@/lib/site";

const CHECKS: Array<{ title: string; text: string; facts: ReactNode }> = [
  {
    title: "Known vulnerabilities",
    text: "Each dependency is looked up in OSV.dev. You see the CVE, its rating and the first version with a fix.",
    facts: "npm, Python, Go and Ruby, from package.json to go.mod. If there is a lock file, the installed version counts.",
  },
  {
    title: "Hardcoded secrets",
    text: "Keys and passwords in the source code are reported before they reach the repository. The value itself is never shown in full.",
    facts: "18 patterns, among them AWS, GitHub, GitLab, npm, Stripe, OpenAI, Anthropic, Slack, Google and private keys. Also in .env and YAML files.",
  },
  {
    title: "Security headers",
    text: "Missing headers and weak values stand out in the config file. A click on the light bulb sets a secure default.",
    facts: "Seven headers in next.config, vercel.json, netlify.toml and helmet(), from Content-Security-Policy to CORS.",
  },
  {
    title: "Threat model",
    text: "bene-guard looks for routes, databases, logins and external services and lists what could go wrong with them, sorted by the STRIDE method.",
    facts: "As a list in the sidebar, as a THREAT-MODEL.md for your repository or as a data flow diagram.",
  },
];

function Step({ children }: { children: ReactNode }) {
  return <li className="relative pl-9 leading-relaxed text-soft before:absolute before:left-0 before:font-display before:text-xl before:font-semibold before:text-ember before:content-[counter(list-item)]">{children}</li>;
}

export function Home() {
  return (
    <SiteFrame>
      <div className="grid items-end gap-x-14 gap-y-7 pt-8 pb-12 sm:pt-14 lg:grid-cols-[1.45fr_1fr]">
        <h1 className="text-[2.7rem] leading-[1.03] font-semibold tracking-tight sm:text-6xl lg:text-[4.1rem]">
          See the security problem while the file is still open
        </h1>
        <div>
          <p className="max-w-lg text-lg leading-relaxed text-soft">
            bene-guard is a free extension for VS Code and editors based on it. It checks dependencies, source code and server settings each time you save.
          </p>
          <p className="mt-6 flex flex-wrap gap-3">
            <a href="#install" className="action action-main">Install bene-guard</a>
            <External href={DEMO_URL} className="action action-quiet">Open the demo project</External>
          </p>
        </div>
      </div>

      <Editor />

      <section id="checks" className="pt-24 sm:pt-32">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Four checks, one list of problems</h2>
        <dl className="mt-12 sm:mt-16">
          {CHECKS.map((check) => (
            <div key={check.title} className="row grid gap-x-12 gap-y-3 py-8 md:grid-cols-[1fr_1.35fr_1.1fr]">
              <dt className="font-display text-2xl font-semibold">{check.title}</dt>
              <dd className="text-lg leading-relaxed">{check.text}</dd>
              <dd className="leading-relaxed text-soft">{check.facts}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid items-center gap-x-16 gap-y-10 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">A grade for the whole project</h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            Every project starts with 100 points. A critical vulnerability costs 20 of them, a high one 12. Weak headers, secrets and threats count as
            well. The status bar shows the grade, the sidebar what it is made of.
          </p>
        </div>
        <GradeScale />
      </section>

      <section id="install" className="pt-24 sm:pt-32">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Install it</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="panel flex flex-col gap-6 rounded-3xl p-6 sm:p-9">
            <h3 className="text-2xl font-semibold">VSCodium, Cursor, Windsurf</h3>
            <ol className="space-y-4">
              <Step>Open the Extensions view and search for “bene-guard”.</Step>
              <Step>
                Look for this icon and the publisher beneking102.
                <img src="/store-icon.png" alt="Dark square with a green shield and a check mark" width="56" height="56" className="mt-3 rounded-xl" />
              </Step>
              <Step>Click Install and open a project.</Step>
            </ol>
            <div className="mt-auto">
              <p className="mb-2 text-sm text-soft">Or in the terminal, here for VSCodium:</p>
              <CopyCommand command="codium --install-extension beneking102.bene-guard" />
            </div>
          </div>
          <div className="panel flex flex-col gap-6 rounded-3xl p-6 sm:p-9">
            <h3 className="text-2xl font-semibold">VS Code</h3>
            <p className="leading-relaxed text-soft">VS Code has a store of its own. bene-guard is not in it, so the file is installed by hand.</p>
            <ol className="space-y-4">
              <Step>Open <External href={STORE_URL}>bene-guard on Open VSX</External> and click Download.</Step>
              <Step>In VS Code, press Ctrl+Shift+P, on a Mac Cmd+Shift+P, and choose “Extensions: Install from VSIX…”.</Step>
              <Step>Select the downloaded file and open a project.</Step>
            </ol>
            <p className="mt-auto leading-relaxed text-soft">Extensions installed this way are not updated from Open VSX. Repeat the steps for a new version.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-x-14 gap-y-6 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Good to know</h2>
        <ul className="space-y-4 text-lg leading-relaxed text-soft">
          <li>
            Only the names and versions of your dependencies leave your computer. They go to <External href="https://osv.dev">OSV.dev</External>. Code,
            secrets and file names stay with you.
          </li>
          <li>Only published vulnerabilities are known. An empty list is a good sign, not a guarantee.</li>
          <li>The threat model sees which parts a project has, not how well they are built. It is a starting point for your own review.</li>
          <li>All findings can be exported as SARIF 2.1.0, a format that GitHub code scanning reads.</li>
        </ul>
      </section>
    </SiteFrame>
  );
}
