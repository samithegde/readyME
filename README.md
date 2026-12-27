# readyME

A lightweight TypeScript library for generating GitHub-ready README content from project metadata.

[![License: MIT](<https://img.shields.io/badge/License-MIT-yellow.svg>)](<https://github.com/samithegde/readyME/blob/main/LICENSE>)

## Features

- Generate README Markdown with a simple TypeScript API
- Support badges, features, installation and usage snippets
- Render project links and custom Markdown sections
- Validate required fields and unsafe URLs
- Safely size code fences for snippets containing backticks

## Installation

```bash
npm install readyme
```

## Usage

```ts
import { generateReadme } from "readyme";

const readme = generateReadme({
  name: "My Project",
  description: "A short description of the project.",
  features: ["Fast", "Easy to use"],
  installation: { code: "npm install my-project", language: "bash" },
  usage: {
    code: 'import { start } from "my-project";\nstart();',
    language: "ts",
  },
  license: "MIT",
});

console.log(readme);
```

## Links

- [GitHub repository](<https://github.com/samithegde/readyME>)
- [Report an issue](<https://github.com/samithegde/readyME/issues>)

## License

MIT

## AI

readyME does not use AI. It runs entirely with deterministic TypeScript code and does not call AI APIs or language models.

## API

**`generateReadme(options: ReadmeOptions): string`**

Returns README Markdown as a string. It does not write files. The `name` and `description` fields are required; all other fields are optional. Badge and link URLs must use HTTP or HTTPS.

## Development

```bash
npm test
npm run build
```
