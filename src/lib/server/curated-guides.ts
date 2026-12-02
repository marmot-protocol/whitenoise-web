import { Marked } from "marked";
import agents from "#lib/content/agents.md?raw";
import builders from "#lib/content/build.md?raw";
import type { GuideDocument } from "#lib/content/guide.js";
import marmot from "#lib/content/marmot.md?raw";
import type { GuideArea } from "#lib/documentation-navigation.js";
import { DEFAULT_LOCALE, type Locale } from "#lib/i18n/index.js";
import { renderDocumentation } from "./docs-markdown";
import { headingIdsOf, localizedRenderOptions, translatedMarkdown } from "./localized-content";

// The curated Agents Markdown owns both the guide and its copyable prompts,
// including the text export. Only top-level setup fences become controls.
async function renderAgentGuide(locale: Locale): Promise<GuideDocument> {
    const source = (await translatedMarkdown(locale, "agents.md")) ?? agents;
    const options = localizedRenderOptions(locale);
    // Section headings keep their English IDs; each section renders separately.
    const ids = source === agents ? undefined : headingIdsOf(agents);
    let consumed = 0;
    const render = (markdown: string) => {
        const count = [...markdown.matchAll(/^#{1,6} /gm)].length;
        const headingIds = ids?.slice(consumed, consumed + count);
        consumed += count;
        return renderDocumentation(markdown, { ...options, headingIds });
    };
    const sections: { name: string; markdown: string; afterMarkdown: string; prompt?: string }[] =
        [];
    let section: (typeof sections)[number] = {
        name: "Getting started",
        markdown: "",
        afterMarkdown: "",
    };
    let hasHeading = false;
    for (const token of new Marked().lexer(source)) {
        if (token.type === "heading" && token.depth === 2) {
            if (hasHeading) {
                sections.push(section);
                section = { name: token.text, markdown: "", afterMarkdown: "" };
            } else {
                section.name = token.text;
                hasHeading = true;
            }
        }
        if (token.type === "code" && token.lang === "agent-setup") {
            section.prompt = token.text;
        } else if (section.prompt !== undefined) {
            section.afterMarkdown += token.raw;
        } else {
            section.markdown += token.raw;
        }
    }
    if (section.markdown.trim()) sections.push(section);
    let title = "Agents";
    const renderedSections = sections.map(({ name, markdown, afterMarkdown, prompt }, index) => {
        const rendered = render(markdown);
        if (index === 0) title = rendered.title;
        return {
            name,
            html: rendered.html,
            afterHtml: afterMarkdown ? render(afterMarkdown).html : "",
            prompt,
        };
    });
    return { title, sections: renderedSections, translated: source !== agents };
}

async function renderArticle(
    markdown: string,
    path: string,
    locale: Locale
): Promise<GuideDocument> {
    const translated = await translatedMarkdown(locale, path);
    const { title, html } = renderDocumentation(translated ?? markdown, {
        ...localizedRenderOptions(locale),
        headingIds: translated ? headingIdsOf(markdown) : undefined,
    });
    return { title, html, translated: Boolean(translated) };
}

type CuratedArea = Exclude<GuideArea, "documentation">;
const render: Record<CuratedArea, (locale: Locale) => Promise<GuideDocument>> = {
    agents: renderAgentGuide,
    builders: (locale) => renderArticle(builders, "build.md", locale),
    marmot: (locale) => renderArticle(marmot, "marmot.md", locale),
};

// These bundled sources change only with a new build. Render once per server instance
// and language, and send only the content the page displays.
const guides = new Map<string, GuideDocument>();

export async function curatedGuide(
    area: CuratedArea,
    locale: Locale = DEFAULT_LOCALE
): Promise<GuideDocument> {
    const key = `${locale}:${area}`;
    let guide = guides.get(key);
    if (!guide) {
        guide = await render[area](locale);
        guides.set(key, guide);
    }
    return guide;
}
