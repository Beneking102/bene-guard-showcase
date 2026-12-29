# bene-guard

Website and demo project of **bene-guard**, a free extension for VS Code, VSCodium, Cursor and Windsurf. It marks known vulnerabilities, hardcoded secrets and missing security headers while you write code.

![CI](https://github.com/Beneking102/bene-guard-showcase/actions/workflows/ci.yml/badge.svg)
[![Open VSX](https://img.shields.io/open-vsx/v/beneking102/bene-guard?label=Open%20VSX)](https://open-vsx.org/extension/beneking102/bene-guard)

- **Website:** [bene-guard.benedikt-pkr.info](https://bene-guard.benedikt-pkr.info)
- **Install the extension:** [Open VSX](https://open-vsx.org/extension/beneking102/bene-guard)
- **Try it:** open the folder [`demo-project`](demo-project) in your editor. It is insecure on purpose.
- **Report a problem with the extension:** [Issues](https://github.com/Beneking102/bene-guard-showcase/issues)

The source code of the extension is not part of this repository.

## The website

The editor on the start page shows what the extension really reported for the files in `demo-project`. The findings are stored in `src/data/demo.json`, and a test checks that they still fit the files.

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run build` | Writes the finished website to `dist` |
| `npm test` | Checks the demo data |
| `npm run lint`, `npm run type-check` | Code checks |

The folder `dist` runs on any static host. `public/_headers` sets the security headers on Cloudflare Pages and Netlify. The website uses no cookies, no analytics and no external servers.

## Data

The vulnerabilities come from [OSV.dev](https://osv.dev) and the [databases it collects](https://osv.dev/#sources), such as the [GitHub Advisory Database](https://github.com/github/advisory-database) (CC BY 4.0). This project is not affiliated with them.

© Benedikt Pankratz
