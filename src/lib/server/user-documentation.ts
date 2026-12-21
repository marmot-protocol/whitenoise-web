import baseline from "#lib/content/documentation-baseline.json";
import captures from "#lib/content/documentation-captures.json";
import content from "#lib/content/user-documentation.json";
import { DEFAULT_LOCALE, type Locale } from "#lib/i18n/index.js";
import { renderLocalizedMarkdown, translatedMarkdown } from "./localized-content";
import { pageError } from "./messages.js";

export type Platform = "android" | "ios" | "macos" | "linux" | "shared";
export type DocumentationPage = {
    slug: string;
    title: string;
    description: string;
    category: string;
    platform: Platform;
    markdown: string;
    sources: string[];
};

const markdownSources = import.meta.glob("/src/lib/content/docs/**/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
});
export const documentationPages: DocumentationPage[] = (
    content as Omit<DocumentationPage, "markdown">[]
).map((page) => ({
    ...page,
    markdown: markdownSources[`/src/lib/content/docs/${page.slug}.md`] as string,
}));
const bySlug = new Map(documentationPages.map((page) => [page.slug, page]));

// Translated titles and descriptions: i18n/<locale>/user-documentation.json maps slug to text.
const registryTranslations = import.meta.glob<
    Record<string, { title: string; description: string }>
>("/src/lib/content/i18n/*/user-documentation.json", { import: "default", eager: true });

/** A guide's title and description in `locale`, falling back to English. */
export function localizedGuideText(slug: string, locale: Locale) {
    const page = bySlug.get(slug);
    const translated =
        locale === DEFAULT_LOCALE
            ? undefined
            : registryTranslations[`/src/lib/content/i18n/${locale}/user-documentation.json`]?.[
                  slug
              ];
    return {
        title: translated?.title || page?.title || slug,
        description: translated?.description || page?.description || "",
    };
}
const platformLabels = {
    android: "Android",
    ios: "iOS",
    macos: "macOS",
    linux: "Linux & Windows",
    shared: "All platforms",
};
export function documentationApplicability(page: Pick<DocumentationPage, "category" | "platform">) {
    if (page.category === "agents") return baseline.connector;
    if (page.category === "build") return baseline.development;
    return page.platform === "shared"
        ? {
              android: baseline.android,
              ios: baseline.ios,
              macos: baseline.macos,
              linux: baseline.linux,
          }
        : baseline[page.platform];
}
export function documentationEvidence(page: Pick<DocumentationPage, "platform">) {
    return page.platform === "shared" ? "source-reviewed" : baseline[page.platform].evidence;
}
const pageIndex = documentationPages.map(({ markdown, ...page }) => ({
    ...page,
    platformLabel: platformLabels[page.platform],
    url: `/docs/${page.slug}`,
    searchText: markdown.replace(/[#*_`>|[\]]/g, " "),
    applicability: documentationApplicability(page),
    evidence: documentationEvidence(page),
}));

export function documentationIndex(locale: Locale = DEFAULT_LOCALE) {
    if (locale === DEFAULT_LOCALE) return pageIndex;
    return pageIndex.map((page) => ({ ...page, ...localizedGuideText(page.slug, locale) }));
}

export async function documentationPage(slug: string, locale: Locale = DEFAULT_LOCALE) {
    const page = bySlug.get(slug);
    if (!page) pageError(404, "documentationNotFound");
    const { markdown, ...metadata } = page;
    const rendered = await renderLocalizedMarkdown(locale, `docs/${slug}.md`, markdown);
    const platforms =
        page.platform === "shared"
            ? []
            : (["android", "ios", "macos", "linux"] as const).flatMap((platform) => {
                  const variant = bySlug.get(
                      slug.replace(/\/(android|ios|macos|linux)(?=\/|$)/, `/${platform}`)
                  );
                  return variant
                      ? [
                            {
                                url: `/docs/${variant.slug}`,
                                platform,
                                label: platformLabels[platform],
                            },
                        ]
                      : [];
              });
    const onboarding = [
        `get-started/install/${page.platform}`,
        `get-started/first-message/${page.platform}`,
        `using/recovery/${page.platform}`,
    ];
    const sequence = onboarding.includes(slug)
        ? onboarding
        : documentationPages
              .filter(
                  (item) =>
                      item.category === page.category &&
                      (item.platform === page.platform || item.platform === "shared")
              )
              .map((item) => item.slug);
    const position = sequence.indexOf(slug);
    const readingLink = (target: string | undefined) => {
        const item = target ? bySlug.get(target) : undefined;
        return item
            ? { title: localizedGuideText(item.slug, locale).title, url: `/docs/${item.slug}` }
            : null;
    };
    return {
        ...metadata,
        ...localizedGuideText(slug, locale),
        translated: rendered.translated,
        previous: readingLink(position > 0 ? sequence[position - 1] : undefined),
        next: readingLink(position >= 0 ? sequence[position + 1] : undefined),
        checkedAt: baseline.checkedAt,
        html: rendered.html,
        headings: rendered.headings,
        hasCaptures: captures.some((capture) => capture.guides.includes(page.slug)),
        platforms,
    };
}

/** The search index for `locale`: searchText comes from the translated Markdown when present. */
export async function localizedDocumentationIndex(locale: Locale = DEFAULT_LOCALE) {
    const pages = documentationIndex(locale);
    if (locale === DEFAULT_LOCALE) return pages;
    return Promise.all(
        pages.map(async (page) => {
            const translated = await translatedMarkdown(locale, `docs/${page.slug}.md`);
            return translated
                ? { ...page, searchText: translated.replace(/[#*_`>|[\]]/g, " ") }
                : page;
        })
    );
}
