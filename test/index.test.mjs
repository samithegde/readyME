import assert from "node:assert/strict";
import test from "node:test";
import { generateReadme } from "../dist/index.js";

test("generates a README with the requested metadata and sections", () => {
  assert.equal(
    generateReadme({
      name: "Widget",
      description: "A useful widget.",
      features: ["Fast", "Simple"],
      installation: { code: "npm install widget", language: "bash" },
      usage: { code: "import { widget } from 'widget';", language: "ts" },
      license: "MIT",
    }),
    [
      "# Widget",
      "",
      "A useful widget.",
      "",
      "## Features",
      "",
      "- Fast",
      "- Simple",
      "",
      "## Installation",
      "",
      "```bash",
      "npm install widget",
      "```",
      "",
      "## Usage",
      "",
      "```ts",
      "import { widget } from 'widget';",
      "```",
      "",
      "## License",
      "",
      "MIT",
      "",
    ].join("\n"),
  );
});

test("omits optional sections and renders backticks safely", () => {
  assert.equal(
    generateReadme({
      name: "Minimal",
      description: "No extras.",
      usage: { code: "```value```" },
    }),
    "# Minimal\n\nNo extras.\n\n## Usage\n\n````\n```value```\n````\n",
  );
});

test("rejects empty required metadata and invalid snippets", () => {
  assert.throws(
    () => generateReadme({ name: " ", description: "Description" }),
    /name must be a non-empty string/,
  );
  assert.throws(
    () =>
      generateReadme({
        name: "Widget",
        description: "Description",
        installation: { code: "npm install", language: "bash\n## Injected" },
      }),
    /valid code-fence label/,
  );
});

test("renders linked badges, project links, and custom Markdown sections", () => {
  assert.equal(
    generateReadme({
      name: "Widget",
      description: "A useful widget.",
      badges: [
        {
          alt: "Build [passing]",
          imageUrl: "https://img.example/build.svg?state=passing",
          linkUrl: "https://github.com/acme/widget/actions",
        },
      ],
      links: [{ label: "API (docs)", url: "https://example.com/api" }],
      sections: [{ title: "Development", content: "Run `npm test` before submitting." }],
    }),
    [
      "# Widget",
      "",
      "A useful widget.",
      "",
      "[![Build \\[passing\\]](<https://img.example/build.svg?state=passing>)](<https://github.com/acme/widget/actions>)",
      "",
      "## Links",
      "",
      "- [API \\(docs\\)](<https://example.com/api>)",
      "",
      "## Development",
      "",
      "Run `npm test` before submitting.",
      "",
    ].join("\n"),
  );
});

test("rejects unsafe URLs and multiline custom headings", () => {
  assert.throws(
    () =>
      generateReadme({
        name: "Widget",
        description: "Description",
        links: [{ label: "Run", url: "javascript:alert(1)" }],
      }),
    /must use http or https/,
  );
  assert.throws(
    () =>
      generateReadme({
        name: "Widget",
        description: "Description",
        sections: [{ title: "Custom\n## Injected", content: "Text" }],
      }),
    /title must be a single line/,
  );
  assert.throws(
    () => generateReadme({ name: "Widget", description: "Description", badges: null }),
    /badges must be an array/,
  );
});
