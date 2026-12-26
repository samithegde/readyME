export interface CodeSnippet {
  code: string;
  language?: string;
}

export interface ReadmeBadge {
  alt: string;
  imageUrl: string;
  linkUrl?: string;
}

export interface ReadmeLink {
  label: string;
  url: string;
}

export interface ReadmeSection {
  title: string;
  content: string;
}

export interface ReadmeOptions {
  name: string;
  description: string;
  badges?: readonly ReadmeBadge[];
  features?: readonly string[];
  installation?: CodeSnippet;
  usage?: CodeSnippet;
  links?: readonly ReadmeLink[];
  license?: string;
  sections?: readonly ReadmeSection[];
}

function requireText(value: unknown, label: string): asserts value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new TypeError(`${label} must be a non-empty string.`);
  }
}

function requireSingleLineText(value: unknown, label: string): asserts value is string {
  requireText(value, label);
  if (/[\r\n]/.test(value)) {
    throw new TypeError(`${label} must be a single line.`);
  }
}

function requireWebUrl(value: unknown, label: string): string {
  requireText(value, label);
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new TypeError(`${label} must be an absolute URL.`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new TypeError(`${label} must use http or https.`);
  }
  return url.toString();
}

function escapeMarkdownText(value: string): string {
  return value.replace(/[\\`*_{}\[\]()#+.!|>]/g, "\\$&");
}

function renderSnippet(snippet: CodeSnippet, label: string): string {
  if (snippet === null || typeof snippet !== "object") {
    throw new TypeError(`${label} must be a code snippet.`);
  }
  requireText(snippet.code, `${label}.code`);

  const language = snippet.language ?? "";
  if (language !== "" && !/^[\w+#.-]+$/.test(language)) {
    throw new TypeError(`${label}.language must be a valid code-fence label.`);
  }

  const longestBacktickRun = Math.max(
    0,
    ...Array.from(snippet.code.matchAll(/`+/g), ([run]) => run.length),
  );
  const fence = "`".repeat(Math.max(3, longestBacktickRun + 1));
  return `${fence}${language}\n${snippet.code}\n${fence}`;
}

function renderBadges(badges: readonly ReadmeBadge[]): string {
  if (!Array.isArray(badges)) {
    throw new TypeError("badges must be an array.");
  }
  return badges
    .map((badge, index) => {
      if (badge === null || typeof badge !== "object") {
        throw new TypeError(`badges[${index}] must be a badge.`);
      }
      requireText(badge.alt, `badges[${index}].alt`);
      const imageUrl = requireWebUrl(badge.imageUrl, `badges[${index}].imageUrl`);
      const image = `![${escapeMarkdownText(badge.alt.trim())}](<${imageUrl}>)`;
      if (badge.linkUrl === undefined) {
        return image;
      }
      const linkUrl = requireWebUrl(badge.linkUrl, `badges[${index}].linkUrl`);
      return `[${image}](<${linkUrl}>)`;
    })
    .join(" ");
}

function renderLinks(links: readonly ReadmeLink[]): string {
  if (!Array.isArray(links)) {
    throw new TypeError("links must be an array.");
  }
  return links
    .map((link, index) => {
      if (link === null || typeof link !== "object") {
        throw new TypeError(`links[${index}] must be a link.`);
      }
      requireText(link.label, `links[${index}].label`);
      const url = requireWebUrl(link.url, `links[${index}].url`);
      return `- [${escapeMarkdownText(link.label.trim())}](<${url}>)`;
    })
    .join("\n");
}

function renderCustomSections(sections: readonly ReadmeSection[]): string[] {
  if (!Array.isArray(sections)) {
    throw new TypeError("sections must be an array.");
  }
  return sections.map((section, index) => {
    if (section === null || typeof section !== "object") {
      throw new TypeError(`sections[${index}] must be a section.`);
    }
    requireSingleLineText(section.title, `sections[${index}].title`);
    requireText(section.content, `sections[${index}].content`);
    return `## ${escapeMarkdownText(section.title.trim())}\n\n${section.content.trim()}`;
  });
}

export function generateReadme(options: ReadmeOptions): string {
  if (options === null || typeof options !== "object") {
    throw new TypeError("options must be an object.");
  }
  requireText(options.name, "name");
  requireText(options.description, "description");

  const sections = [`# ${options.name}`, options.description.trim()];

  if (options.badges !== undefined) {
    const badges = renderBadges(options.badges);
    if (badges.length > 0) {
      sections.push(badges);
    }
  }

  if (options.features !== undefined) {
    if (!Array.isArray(options.features)) {
      throw new TypeError("features must be an array of non-empty strings.");
    }
    if (options.features.length > 0) {
      options.features.forEach((feature, index) =>
        requireText(feature, `features[${index}]`),
      );
      sections.push(`## Features\n\n${options.features.map((feature) => `- ${feature.trim()}`).join("\n")}`);
    }
  }

  if (options.installation !== undefined) {
    sections.push(`## Installation\n\n${renderSnippet(options.installation, "installation")}`);
  }

  if (options.usage !== undefined) {
    sections.push(`## Usage\n\n${renderSnippet(options.usage, "usage")}`);
  }

  if (options.links !== undefined) {
    const links = renderLinks(options.links);
    if (links.length > 0) {
      sections.push(`## Links\n\n${links}`);
    }
  }

  if (options.license !== undefined) {
    requireText(options.license, "license");
    sections.push(`## License\n\n${options.license.trim()}`);
  }

  if (options.sections !== undefined) {
    sections.push(...renderCustomSections(options.sections));
  }

  return `${sections.join("\n\n")}\n`;
}
