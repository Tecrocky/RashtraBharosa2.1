/**
 * Lightweight browser-native HTML sanitizer to prevent XSS in CMS-rendered markup.
 * Uses DOMParser to remove dangerous elements, inline event handlers, and javascript: URIs.
 */
const BLOCKED_TAGS = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "link",
  "meta",
  "base",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "svg",
  "math",
]);

const URL_ATTRS = new Set(["href", "src", "xlink:href", "action", "formaction"]);

export function sanitizeHtml(dirtyHtml: string | undefined | null): string {
  if (!dirtyHtml) return "";
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return dirtyHtml.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(dirtyHtml, "text/html");

    const walkAndClean = (root: Element) => {
      const children = Array.from(root.children);
      for (const el of children) {
        const tag = el.tagName.toLowerCase();
        if (BLOCKED_TAGS.has(tag)) {
          el.remove();
          continue;
        }

        // Remove inline event handlers and unsafe protocols
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          const val = attr.value.trim().toLowerCase();

          if (name.startsWith("on") || name === "srcdoc") {
            el.removeAttribute(attr.name);
            continue;
          }

          if (
            URL_ATTRS.has(name) &&
            (val.startsWith("javascript:") || val.startsWith("vbscript:") || val.startsWith("data:text/html"))
          ) {
            el.removeAttribute(attr.name);
          }
        }

        walkAndClean(el);
      }
    };

    walkAndClean(doc.body);
    return doc.body.innerHTML;
  } catch {
    return "";
  }
}
