import MarkdownIt from "markdown-it";
import type { Copy } from "./editorial";

// No raw HTML, arbitrary attributes, images, scripts or automatic URL guessing.
// All user text passes through the parser's HTML escaping.
const md = new MarkdownIt({
  html: false,
  linkify: false,
  maxNesting: 24,
}).disable(["image", "autolink"]);
md.validateLink = (href) => {
  let allowed = false;
  try {
    const url = new URL(href, "https://propexit.ae");
    allowed =
      /^(https:\/\/[^/]|\/(?!\/)|#[a-z0-9])/i.test(href) &&
      !/[\\\s\x00-\x1f]/.test(href) &&
      !url.username &&
      !url.password &&
      url.protocol === "https:" &&
      !/^\/(admin|staff|api)(\/|$)/i.test(url.pathname);
  } catch {}
  if (!allowed)
    throw Error(
      "Use an absolute HTTPS link, a public site path starting with / or a section fragment.",
    );
  return true;
};
md.renderer.rules.table_open = () =>
  '<div class="reading-table" role="region" aria-label="Data table" tabindex="0"><table>';
md.renderer.rules.table_close = () => "</table></div>";
md.renderer.rules.th_open = () => '<th scope="col">';
export function renderBody(raw: string) {
  const env = {};
  const tokens = md.parse(raw, env);
  const ids = new Set(["main"]);
  const links: string[] = [];
  for (const [i, t] of tokens.entries()) {
    if (t.type === "heading_open") {
      if (!["h2", "h3"].includes(t.tag))
        throw Error(
          "Use only H2 and H3 headings. The headline supplies the H1.",
        );
      const heading = tokens[i + 1];
      const label = heading.content;
      const custom = label.match(/ +\{#([a-z0-9-]+)\}$/);
      const last = heading.children?.at(-1);
      if (custom && last?.type === "text")
        last.content = last.content.replace(custom[0], "");
      const base =
        custom?.[1] ||
        label
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") ||
        "section";
      let id = base;
      for (let n = 2; ids.has(id); n++) id = base + "-" + n;
      ids.add(id);
      t.attrSet("id", id);
    }
    if (t.type === "inline") {
      const first = t.children?.[0];
      if (first?.type === "text" && tokens[i - 2]?.type === "list_item_open") {
        first.content = first.content.replace(/^\[([ xX])\]\s+/, (_, v) =>
          v === " " ? "☐ " : "☑ ",
        );
      }
      for (const child of t.children || [])
        if (child.type === "link_open")
          links.push(String(child.attrGet("href")));
    }
  }
  if (links.some((h) => h.startsWith("#") && !ids.has(h.slice(1))))
    throw Error("A fragment does not match a heading in this body.");
  return { html: md.renderer.render(tokens, md.options, env), links };
}

// Preserve explicit pilot anchors when an editor first converts legacy sections.
export function asMarkdown(c: Copy) {
  if (c.markdown) return c.markdown;
  function refs(anchor?: string) {
    return c.sources
      .filter((s) => s.anchor === anchor)
      .map((s) => "[" + s.label + "](<" + s.url + ">) (" + s.publisher + ")")
      .join("\n\n");
  }
  return [
    ...c.sections.map((s) =>
      [
        "## " + s.heading + " {#" + s.anchor + "}",
        s.lines
          .map((l) => (s.list ? "- " : "") + l)
          .join(s.list ? "\n" : "\n\n"),
        refs(s.anchor),
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
    refs(),
  ]
    .filter(Boolean)
    .join("\n\n");
}
