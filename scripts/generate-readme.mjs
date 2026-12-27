import { writeFile } from "node:fs/promises";
import { generateReadme } from "../dist/index.js";

const readme = generateReadme({
  name: "readyME",
  description:
    "A lightweight TypeScript library for generating GitHub-ready README content from project metadata.",
  badges: [
    {
      alt: "License: MIT",
      imageUrl: "https://img.shields.io/badge/License-MIT-yellow.svg",
      linkUrl: "https://github.com/samithegde/readyME/blob/main/LICENSE",
    },
  ],
  features: [
    "Generate README Markdown with a simple TypeScript API",
    "Support badges, features, installation and usage snippets",
    "Render project links and custom Markdown sections",
    "Validate required fields and unsafe URLs",
    "Safely size code fences for snippets containing backticks",
  ],
  installation: {
    code: "npm install readyme",
    language: "bash",
  },
  usage: {
    code: `import { generateReadme } from "readyme";

const readme = generateReadme({
  name: "My Project",
  description: "A short description of the project.",
  features: ["Fast", "Easy to use"],
  installation: { code: "npm install my-project", language: "bash" },
  usage: {
    code: 'import { start } from "my-project";\\nstart();',
    language: "ts",
  },
  license: "MIT",
});

console.log(readme);`,
    language: "ts",
  },
  links: [
    {
      label: "GitHub repository",
      url: "https://github.com/samithegde/readyME",
    },
    {
      label: "Report an issue",
      url: "https://github.com/samithegde/readyME/issues",
    },
  ],
  license: "MIT",
  sections: [
    {
      title: "AI",
      content:
        "readyME does not use AI. It runs entirely with deterministic TypeScript code " +
        "and does not call AI APIs or language models.",
    },
    {
      title: "API",
      content:
        "**`generateReadme(options: ReadmeOptions): string`**\n\n" +
        "Returns README Markdown as a string. It does not write files. " +
        "The `name` and `description` fields are required; all other fields are optional. " +
        "Badge and link URLs must use HTTP or HTTPS.",
    },
    {
      title: "Development",
      content: "```bash\nnpm test\nnpm run build\n```",
    },
  ],
});

await writeFile(new URL("../README.md", import.meta.url), readme, "utf8");
