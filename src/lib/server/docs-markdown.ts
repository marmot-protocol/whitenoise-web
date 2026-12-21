import { Marked } from "marked";
import sanitizeHtml from "sanitize-html";

export type RenderOptions = {
    /** Heading IDs from the English source, so anchors and links work in every language. */
    headingIds?: readonly string[];
    /** Rewrites root-relative link and image URLs, e.g. to a localized page or capture. */
    rewriteUrl?: (url: string, kind: "link" | "image") => string;
    /** Image attributes measured from a localized capture. */
    imageAttributes?: (url: string) => { alt?: string; width: string; height: string } | undefined;
    /** Accessible names for generated regions. */
    labels?: { code: string; table: string };
};

const ENGLISH_LABELS = { code: "Code example", table: "Scrollable documentation table" };
const CAPTURE_URL =
    /^\/docs\/(?:android|ios|linux|macos)\/(?:[a-z]{2}(?:-[a-z]+)?\/)?[a-z-]+\.(?:svg|png)$/;

export function renderDocumentation(markdown: string, options: RenderOptions = {}) {
    const {
        headingIds,
        rewriteUrl = (url: string) => url,
        imageAttributes,
        labels = ENGLISH_LABELS,
    } = options;
    let headingIndex = 0;
    const headings: { id: string; text: string; depth: number }[] = [];
    const slugs = new Set<string>();
    let title = "Documentation";
    let foundTitle = false;
    const parser = new Marked({ gfm: true, breaks: false });
    parser.use({
        renderer: {
            heading({ tokens, depth }) {
                const html = this.parser.parseInline(tokens);
                const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
                    .replace(/&amp;/g, "&")
                    .replace(/&lt;/g, "<")
                    .replace(/&gt;/g, ">")
                    .replace(/&quot;/g, '"')
                    .replace(/&#39;/g, "'");
                const base = text
                    .toLowerCase()
                    .replace(/[^\p{L}\p{N}_\s-]/gu, "")
                    .replace(/\s/g, "-");
                let id = headingIds?.[headingIndex] ?? base ?? "section";
                headingIndex++;
                if (!id) id = "section";
                let count = 1;
                while (slugs.has(id)) id = `${base || "section"}-${count++}`;
                slugs.add(id);
                if (depth === 1 && !foundTitle) {
                    foundTitle = true;
                    title = text;
                    return `<span id="${id}"></span>`;
                }
                const level = Math.max(2, depth);
                if (level <= 3) headings.push({ id, text, depth: level });
                return `<h${level} id="${id}">${html}</h${level}>`;
            },
        },
    });
    const html = sanitizeHtml(parser.parse(markdown) as string, {
        allowedTags: [
            "a",
            "p",
            "br",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "ul",
            "ol",
            "li",
            "pre",
            "code",
            "strong",
            "em",
            "del",
            "blockquote",
            "hr",
            "table",
            "thead",
            "tbody",
            "tr",
            "th",
            "td",
            "img",
            "figure",
            "figcaption",
            "span",
        ],
        allowedAttributes: {
            a: ["href", "title", "rel", "id", "data-sveltekit-reload"],
            figcaption: ["class"],
            span: ["id"],
            h2: ["id"],
            h3: ["id"],
            h4: ["id"],
            h5: ["id"],
            h6: ["id"],
            code: ["class"],
            pre: ["tabindex", "role", "aria-label"],
            ol: ["start"],
            img: ["src", "alt", "title", "loading", "width", "height"],
        },
        allowedClasses: { figcaption: ["type-small"] },
        allowedSchemes: ["https", "http", "mailto"],
        allowedSchemesByTag: { img: ["https", "http"] },
        allowProtocolRelative: false,
        transformTags: {
            pre: () => ({
                tagName: "pre",
                attribs: { tabindex: "0", role: "region", "aria-label": labels.code },
            }),
            a: (_tag, attributes) => {
                const href = attributes.href?.startsWith("/")
                    ? rewriteUrl(
                          attributes.href,
                          CAPTURE_URL.test(attributes.href) ? "image" : "link"
                      )
                    : attributes.href;
                return {
                    tagName: "a",
                    attribs: {
                        ...attributes,
                        ...(href ? { href, rel: "noopener noreferrer" } : {}),
                        ...(CAPTURE_URL.test(href ?? "") ? { "data-sveltekit-reload": "" } : {}),
                    },
                };
            },
            img: (_tag, attributes) => ({
                tagName: "img",
                attribs: {
                    ...attributes,
                    ...(attributes.src ? imageAttributes?.(attributes.src) : undefined),
                    ...(attributes.src?.startsWith("/")
                        ? { src: rewriteUrl(attributes.src, "image") }
                        : {}),
                    loading: "lazy",
                },
            }),
        },
    })
        .replace(
            /<table>/g,
            `<div class="technical-scroll" tabindex="0" role="region" aria-label="${labels.table.replace(/"/g, "&quot;")}"><table>`
        )
        .replace(/<\/table>/g, "</table></div>");
    return { title, html, headings };
}
