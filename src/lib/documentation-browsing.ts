import { DEFAULT_LOCALE, type Locale, localizePath, splitLocale } from "#lib/i18n/index.js";

export function guideFilters(url: { readonly searchParams: Pick<URLSearchParams, "get"> }) {
    const selected = url.searchParams.get("platform");
    return {
        platform:
            selected === "ios" ||
            selected === "macos" ||
            selected === "linux" ||
            selected === "all"
                ? selected
                : "android",
        query: url.searchParams.get("q") ?? "",
    };
}

/** The guide index with filters, in `locale` (English by default). */
export function guideIndexUrl(
    platform: string,
    query: string,
    slug?: string,
    locale: Locale = DEFAULT_LOCALE
) {
    const url = new URL("https://www.whitenoise.chat/docs");
    if (platform !== "android") url.searchParams.set("platform", platform);
    if (query) url.searchParams.set("q", query);
    if (slug) url.hash = `guide-${slug.replaceAll("/", "-")}`;
    return localizePath(url.pathname + url.search + url.hash, locale);
}

/** Where "All guides" leads: the index the reader came from, in the current language. */
export function guideReturnUrl(
    value: string | null,
    platform: string,
    locale: Locale = DEFAULT_LOCALE
) {
    if (value) {
        try {
            const url = new URL(value, "https://www.whitenoise.chat");
            if (
                url.origin === "https://www.whitenoise.chat" &&
                splitLocale(url.pathname).path === "/docs"
            ) {
                const filters = guideFilters(url);
                const target = guideIndexUrl(filters.platform, filters.query, undefined, locale);
                return target + (/^#guide-[a-z0-9-]+$/.test(url.hash) ? url.hash : "");
            }
        } catch {
            // Invalid navigation context falls back to the current platform.
        }
    }
    return guideIndexUrl(
        platform === "ios" || platform === "macos" || platform === "linux" ? platform : "android",
        "",
        undefined,
        locale
    );
}

export function withGuideContext(destination: string, context: string) {
    const url = new URL(destination, "https://www.whitenoise.chat");
    url.searchParams.set("guides", context);
    return url.pathname + url.search + url.hash;
}
