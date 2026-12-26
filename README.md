# readyME README Generator

A TypeScript library for generating GitHub-ready `README.md` content from project metadata.

## Installation

```bash
npm install readyme-readme-generator
```

## Usage

```ts
import { generateReadme } from "readyme-readme-generator";

const markdown = generateReadme({
  name: "My Project",
  description: "A short description of the project.",
  features: ["Easy to use", "Written in TypeScript"],
  badges: [
    {
      alt: "Build status",
      imageUrl: "https://img.shields.io/badge/build-passing-brightgreen",
      linkUrl: "https://github.com/example/my-project/actions",
    },
  ],
  installation: {
    code: "npm install my-project",
    language: "bash",
  },
  usage: {
    code: 'import { start } from "my-project";\nstart();',
    language: "ts",
  },
  links: [
    { label: "Documentation", url: "https://example.com/docs" },
    { label: "Issue tracker", url: "https://github.com/example/my-project/issues" },
  ],
  license: "MIT",
  sections: [
    { title: "Contributing", content: "Pull requests are welcome." },
  ],
});

console.log(markdown);
```

`generateReadme` returns Markdown as a string and does not write files. The project name and description are required. Features, badges, installation and usage snippets, project links, a license, and custom sections are optional. Badge and link URLs must be absolute HTTP(S) URLs, and labels are escaped for Markdown. Custom section bodies are passed through as Markdown; section titles must be a single line. Code fences are sized to safely contain backticks in snippets.
