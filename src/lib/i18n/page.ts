// Translation helpers for components. They read the language and messages that the root
// layout and the current page loaded, so templates stay reactive without extra context.
import { page } from "$app/state";
import {
    DEFAULT_LOCALE,
    formatMessage,
    type Locale,
    localeInfo,
    localizePath,
    lookupMessage,
    type Messages,
    messageParts,
} from "./index.js";

export function currentLocale(): Locale {
    return (page.data?.locale as Locale | undefined) ?? DEFAULT_LOCALE;
}

export function currentLang(): string {
    return localeInfo(currentLocale()).lang;
}

function find(key: string): unknown {
    return (
        lookupMessage(page.data?.messages as Messages | undefined, key) ??
        lookupMessage(page.data?.common as Messages | undefined, key)
    );
}

/** A translated string. A missing key renders as the key so it is easy to spot. */
export function t(key: string, params?: Record<string, string | number>): string {
    const value = find(key);
    return typeof value === "string" ? formatMessage(value, params) : key;
}

/**
 * Format a count using the locale’s plural rules. The catalog defines `one` and `other`.
 * Languages with additional plural categories use wording in `other` that fits them all.
 */
export function tc(key: string, count: number): string {
    const category = new Intl.PluralRules(currentLang()).select(count);
    const form = find(`${key}.${category}`);
    return typeof form === "string"
        ? formatMessage(form, { count: count.toLocaleString(currentLang()) })
        : t(`${key}.other`, { count: count.toLocaleString(currentLang()) });
}

/** A translated sentence split around `{slot}` placeholders that a template fills in. */
export function tp(key: string, params?: Record<string, string | number>) {
    return messageParts(t(key, params));
}

/** A translated list or object, such as FAQ entries. */
export function tm<T>(key: string): T {
    const value = find(key);
    if (value === undefined) throw new Error(`Missing message: ${key}`);
    return value as T;
}

/** True when a non-English page shows English text because its translation is missing. */
export function showsEnglish(translated: boolean | undefined): boolean {
    return currentLocale() !== DEFAULT_LOCALE && translated === false;
}

/** The current-language URL of an internal page. */
export function href(path: string): string {
    return localizePath(path, currentLocale());
}
