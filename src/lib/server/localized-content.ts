import captures from "#lib/content/documentation-captures.json";
import { DEFAULT_LOCALE, type Locale, localizePath } from "#lib/i18n/index.js";
import { type RenderOptions, renderDocumentation } from "./docs-markdown";
import { messagesFor } from "./messages";

// Translations mirror src/lib/content: i18n/<locale>/<path>.md beside each English source.
const translations = import.meta.glob<string>("/src/lib/content/i18n/*/**/*.md", {
    query: "?raw",
    import: "default",
});

/** The translated Markdown for a content path such as `docs/settings/relays.md`, if any. */
export function translatedMarkdown(locale: Locale, path: string): Promise<string> | undefined {
    if (locale === DEFAULT_LOCALE) return undefined;
    return translations[`/src/lib/content/i18n/${locale}/${path}`]?.();
}

type Dimensions = { width: number; height: number };
type Capture = {
    url: string;
    presentation?: { url: string };
    locales?: Record<
        string,
        { dimensions: Dimensions; presentation: { crop: Dimensions; alt: string } }
    >;
};
const localizedCaptures = new Map<string, Map<Locale, Dimensions & { alt: string }>>();
for (const capture of captures as Capture[]) {
    if (!capture.locales) continue;
    const entries = Object.entries(capture.locales);
    localizedCaptures.set(
        capture.url,
        new Map(
            entries.map(([locale, image]) => [
                locale,
                { ...image.dimensions, alt: image.presentation.alt },
            ])
        )
    );
    if (capture.presentation) {
        localizedCaptures.set(
            capture.presentation.url,
            new Map(
                entries.map(([locale, image]) => [
                    locale,
                    { ...image.presentation.crop, alt: image.presentation.alt },
                ])
            )
        );
    }
}

/**
 * The screenshot for `locale` when one was captured in that language, otherwise the
 * English capture. Localized files sit in a language folder beside the English file.
 */
export function localizedCaptureUrl(url: string, locale: Locale): string {
    if (!localizedCaptures.get(url)?.has(locale)) return url;
    return url.replace(/\/([a-z-]+\.(?:svg|png))$/, `/${locale}/$1`);
}

/** Rendering options for a page in `locale`: localized links, captures and labels. */
export function localizedRenderOptions(locale: Locale): RenderOptions {
    const labels = messagesFor(locale, "common").documentation as {
        codeExample: string;
        scrollableTable: string;
    };
    return {
        labels: { code: labels.codeExample, table: labels.scrollableTable },
        rewriteUrl: (url, kind) =>
            kind === "image" ? localizedCaptureUrl(url, locale) : localizePath(url, locale),
        imageAttributes: (url) => {
            const image = localizedCaptures.get(url)?.get(locale);
            return (
                image && {
                    alt: image.alt,
                    width: String(image.width),
                    height: String(image.height),
                }
            );
        },
    };
}

/**
 * Renders a content file in `locale`. A translation keeps the English heading IDs, so
 * links to sections work in every language. Missing translations render the English text.
 */
export async function renderLocalizedMarkdown(locale: Locale, path: string, english: string) {
    const options = localizedRenderOptions(locale);
    const translated = await translatedMarkdown(locale, path);
    if (!translated) return { ...renderDocumentation(english, options), translated: false };
    const headingIds = headingIdsOf(english);
    return { ...renderDocumentation(translated, { ...options, headingIds }), translated: true };
}

/** Every heading ID in document order, including the title anchor. */
export function headingIdsOf(markdown: string): string[] {
    const { html } = renderDocumentation(markdown);
    return [...html.matchAll(/<(?:h[2-6]|span) id="([^"]+)"/g)].map((match) => match[1]);
}
