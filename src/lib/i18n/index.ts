import config from "./locales.json" with { type: "json" };

export type Locale = string;
export type LocaleInfo = (typeof config.locales)[number];
export type Messages = { [key: string]: string | Messages | Messages[] | string[] };

export const DEFAULT_LOCALE: Locale = config.defaultLocale;
export const LOCALES: readonly LocaleInfo[] = config.locales;
export const LOCALE_CODES: readonly Locale[] = LOCALES.map(({ code }) => code);
/** Stores an explicit language choice; the site sets no cookies. */
export const LOCALE_STORAGE_KEY = "wn-locale";

const prefixed = new Set(LOCALE_CODES.filter((code) => code !== DEFAULT_LOCALE));

export function isLocale(value: unknown): value is Locale {
    return typeof value === "string" && LOCALE_CODES.includes(value);
}

export function localeInfo(locale: Locale): LocaleInfo {
    return LOCALES.find(({ code }) => code === locale) ?? LOCALES[0];
}

/** Splits `/de/docs` into `de` and `/docs`. English pages have no prefix. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
    const [, first = "", ...rest] = pathname.split("/");
    if (!prefixed.has(first)) return { locale: DEFAULT_LOCALE, path: pathname };
    return { locale: first, path: `/${rest.join("/")}` };
}

/**
 * The Marmot Protocol guide keeps its historical `.md` URL but is a translated page
 * like the other guides, so it is the one path with an extension that takes a prefix.
 */
export const MARMOT_GUIDE_PATH = "/docs/marmot/README.md";

/**
 * Paths that are files or machine endpoints exist once, in English, and are never
 * prefixed: assets, Markdown exports, feeds, discovery documents and app internals.
 */
export function isLocalizablePath(path: string): boolean {
    if (!path.startsWith("/") || path.startsWith("//")) return false;
    // A path that already carries a language prefix is judged by the page it names.
    const { path: pathname } = splitLocale(path.split(/[?#]/, 1)[0]);
    if (pathname === MARMOT_GUIDE_PATH) return true;
    if (pathname === "/design-system") return false;
    if (pathname.startsWith("/_app/") || pathname.startsWith("/.well-known/")) return false;
    if (pathname.startsWith("/docs/mdk/") || pathname.startsWith("/docs/marmot/")) return false;
    return !/\.[a-z0-9]+$/i.test(pathname);
}

/** Returns the URL of an internal page in `locale`; other links are returned unchanged. */
export function localizePath(path: string, locale: Locale): string {
    if (!isLocalizablePath(path)) return path;
    const [pathname] = path.split(/[?#]/, 1);
    const base = splitLocale(pathname).path + path.slice(pathname.length);
    if (locale === DEFAULT_LOCALE || !prefixed.has(locale)) return base;
    // The localized home page is `/de`, never `/de/`, which would redirect.
    return /^\/(?:[?#]|$)/.test(base) ? `/${locale}${base.slice(1)}` : `/${locale}${base}`;
}

/** Rewrites root-relative `href` attributes in rendered HTML for `locale`. */
export function localizeHtmlLinks(html: string, locale: Locale): string {
    if (locale === DEFAULT_LOCALE) return html;
    return html.replace(
        /(<a\b[^>]*?\shref=")(\/[^"]*)(")/g,
        (_match, start: string, href: string, end: string) =>
            `${start}${localizePath(href, locale)}${end}`
    );
}

/** The URL of a page in every language, for `hreflang` alternates in pages and sitemaps. */
export function alternatePaths(path: string): { locale: Locale; lang: string; path: string }[] {
    return LOCALES.map(({ code, lang }) => ({
        locale: code,
        lang,
        path: localizePath(path, code),
    }));
}

/**
 * Language menu entries for the page at `pathname`. Each keeps the query and fragment, so
 * switching language opens the same place on the same page.
 */
export function languageLinks(pathname: string, search = "", hash = "") {
    const { locale: current, path } = splitLocale(pathname);
    return LOCALES.map(({ code, lang, name }) => ({
        code,
        lang,
        name,
        href: localizePath(`${path}${search}${hash}`, code),
        current: code === current,
    }));
}

/** Saves a choice from the language menu so later first visits open in that language. */
export function rememberLocale(locale: Locale, storage?: Pick<Storage, "setItem">) {
    try {
        (storage ?? globalThis.localStorage)?.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
        // Private browsing can block storage; the link still opens the chosen language.
    }
}

/** Reads `a.b.c` from a nested message tree. */
export function lookupMessage(messages: Messages | undefined, key: string): unknown {
    let value: unknown = messages;
    for (const part of key.split(".")) {
        if (value === null || typeof value !== "object") return undefined;
        value = (value as Record<string, unknown>)[part];
    }
    return value;
}

/** Replaces `{name}` placeholders. Unknown placeholders stay visible so tests catch them. */
export function formatMessage(template: string, params: Record<string, string | number> = {}) {
    return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match
    );
}

/**
 * Splits a message around its `{name}` slots so a template can render a link or emphasis
 * in place without markup in the message: "Open {settings}." becomes text and a slot.
 */
export function messageParts(template: string): { text: string; slot?: string }[] {
    const parts: { text: string; slot?: string }[] = [];
    let last = 0;
    for (const match of template.matchAll(/\{(\w+)\}/g)) {
        if (match.index > last) parts.push({ text: template.slice(last, match.index) });
        parts.push({ text: "", slot: match[1] });
        last = match.index + match[0].length;
    }
    if (last < template.length) parts.push({ text: template.slice(last) });
    return parts;
}

/**
 * Layers a translation over the English messages. Missing or empty translated strings
 * fall back to English, so an incomplete language never shows a blank control.
 */
export function mergeMessages<T>(english: T, translated: unknown): T {
    if (typeof english === "string") {
        return (typeof translated === "string" && translated.trim() ? translated : english) as T;
    }
    if (Array.isArray(english)) {
        const items = Array.isArray(translated) ? translated : [];
        return english.map((item, index) => mergeMessages(item, items[index])) as T;
    }
    if (english !== null && typeof english === "object") {
        const source = (translated ?? {}) as Record<string, unknown>;
        return Object.fromEntries(
            Object.entries(english).map(([key, value]) => [key, mergeMessages(value, source[key])])
        ) as T;
    }
    return english;
}
