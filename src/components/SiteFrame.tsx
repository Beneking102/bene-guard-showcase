import type { ReactNode } from "react";
import { LogoMark } from "@/components/Logo";
import { IMPRINT_URL, REPOSITORY_URL } from "@/lib/site";

const quietLink = "inline-flex min-h-11 items-center text-soft transition-colors hover:text-text";

export function External({ href, className = "link", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5 sm:py-7">
        <a href="/" className="flex min-h-11 items-center gap-3">
          <LogoMark />
          <span className="font-display text-lg font-semibold tracking-tight">bene-guard</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-6">
          <a href="/#checks" className={`${quietLink} max-sm:hidden`}>What it checks</a>
          <a href="/#install" className={quietLink}>Install</a>
          <External href={REPOSITORY_URL} className={`${quietLink} max-sm:hidden`}>GitHub</External>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-24 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 pb-10 text-sm text-soft">
        <p className="max-w-2xl leading-relaxed">
          The vulnerabilities shown here come from <External href="https://osv.dev">OSV.dev</External> and the{" "}
          <External href="https://osv.dev/#sources">databases it collects</External>, such as the GitHub Advisory Database (CC BY 4.0).
          bene-guard is not affiliated with them, with Microsoft or with the makers of the editors named here.
        </p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
          <External href={IMPRINT_URL} className={quietLink}>Legal notice</External>
          <a href="/privacy" className={quietLink}>Privacy</a>
          <External href="https://benedikt-pkr.info" className={quietLink}>Benedikt Pankratz</External>
        </nav>
      </footer>
    </div>
  );
}
