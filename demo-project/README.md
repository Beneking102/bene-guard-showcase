# Demo project

This small project is insecure on purpose. It shows what [bene-guard](https://open-vsx.org/extension/beneking102/bene-guard) finds. Do not run it on a server.

1. Install the extension.
2. Open this folder in your editor.
3. Open the Problems panel, or the shield icon in the activity bar for the overview.

| File | What is wrong with it |
|---|---|
| `package.json`, `requirements.txt` | Old versions with published vulnerabilities |
| `app.js` | API key, password, token and JWT secret in the source code |
| `next.config.js` | Missing security headers, a short HSTS time and an open CORS rule |

All credentials are made up.
