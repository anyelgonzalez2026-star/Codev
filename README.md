# Codev

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE.txt)

Codev is a fast, open-source code editor for the web. It gives you a complete editing
experience in the browser: syntax highlighting, IntelliSense, debugging, Git, a
terminal, and a rich extension model.

**Live app:** [codev-3nzye1.freebuff.site](https://codev-3nzye1.freebuff.site)

## Features

* **Editing** — multi-cursor editing, search and replace, code folding, and a
  command palette.
* **Languages** — built-in syntax support for many languages, with rich language
  features for TypeScript, JavaScript, JSON, HTML, CSS, Markdown, and more.
* **Codev themes** — **Codev Light** (default light) and **Codev Dark** (default
  dark), made for this editor.
* **Built-in extensions** — themes, language grammars, Emmet, Git support,
  debugging, notebooks, and more.
* **Custom branding** — the Codev name, app icon, colors, and layout.

## Development

Install dependencies:

```bash
pnpm install
```

Compile the editor:

```bash
pnpm run compile-web
pnpm run build-fast --client-only
```

Build the web app and deploy it:

```bash
pnpm exec gulp vscode-web-min-ci
```

The production package is in `deploy/vscode-web`. The Worker in
`deploy/codev-worker.js` serves the app and its main script.

## Creator

Made By Anyel Gonzalez

## License

Copyright (c) Microsoft Corporation. All rights reserved.

Licensed under the [MIT](LICENSE.txt) license.
