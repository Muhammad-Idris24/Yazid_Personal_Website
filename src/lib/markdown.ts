import "server-only";
import { Marked } from "marked";

const marked = new Marked({ gfm: true, breaks: false, async: false });

// Raw HTML from content is escaped, not rendered: editors write Markdown only.
marked.use({
  renderer: {
    html({ text }) {
      return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    },
    link({ href, title, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} rel="noopener noreferrer">${inner}</a>`
        : `<a href="${href}"${t}>${inner}</a>`;
    },
  },
});

export function renderMarkdown(src: string): string {
  return marked.parse(src) as string;
}

/** One paragraph of inline Markdown (links, bold, italics). */
export function renderInline(src: string): string {
  return marked.parseInline(src) as string;
}

/** Plain multi-paragraph text (from CMS `text` fields) → paragraphs. */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
