import termsMarkdown from "#lib/content/terms-of-service.md?raw";
import { localizeHtmlLinks, splitLocale } from "#lib/i18n/index.js";
import { renderBlogHtml } from "#lib/server/blog-markdown.js";
import { translatedMarkdown } from "#lib/server/localized-content.js";
import { messagesFor } from "#lib/server/messages.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url }) => {
    const { locale } = splitLocale(url.pathname);
    const translated = await translatedMarkdown(locale, "terms-of-service.md");
    const sections: { id: string; title: string }[] = [];
    const safeHtml = localizeHtmlLinks(renderBlogHtml(translated ?? termsMarkdown), locale).replace(
        /<h2>(\d+)\. ([^<]+)<\/h2>/g,
        (_heading, number: string, title: string) => {
            const id = `section-${number}`;
            sections.push({ id, title: `${number}. ${title}` });
            return `<h2 id="${id}">${number}. ${title}</h2>`;
        }
    );
    const firstSection = safeHtml.indexOf('<h2 id="section-1">');
    return {
        messages: messagesFor(locale, "legal"),
        introductionHtml: safeHtml.slice(0, firstSection),
        sectionsHtml: safeHtml.slice(firstSection),
        sections,
        // The English text governs; translated pages say so and link to it.
        translated: Boolean(translated),
    };
};
