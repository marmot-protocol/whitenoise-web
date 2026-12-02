import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import config from "./i18n/locales.json";

const bootstrap = readFileSync("static/locale.js", "utf8");

/** Runs the real head script and returns the URL it replaced the page with, if any. */
function visit(
    url: string,
    {
        stored = null,
        languages = ["en-US"],
        referrer = "",
        blocked = false,
    }: { stored?: string | null; languages?: string[]; referrer?: string; blocked?: boolean } = {}
) {
    const { pathname, search, hash, origin } = new URL(url);
    let replaced: string | undefined;
    runInNewContext(bootstrap, {
        URL,
        location: {
            pathname,
            search,
            hash,
            origin,
            replace: (target: string) => {
                replaced = target;
            },
        },
        document: { referrer },
        localStorage: {
            getItem: () => {
                if (blocked) throw new Error("Storage blocked");
                return stored;
            },
        },
        navigator: { languages, language: languages[0] },
    });
    return replaced;
}

const site = "https://www.whitenoise.chat";

describe("locale bootstrap", () => {
    it("lists exactly the non-default locales", () => {
        const listed = bootstrap.match(/const locales = (\[[^\]]*\])/)?.[1];
        expect(listed).toBeTruthy();
        expect(JSON.parse(listed as string)).toEqual(
            config.locales.map(({ code }) => code).filter((code) => code !== config.defaultLocale)
        );
    });

    it("prefers the stored choice over browser languages", () => {
        expect(visit(`${site}/faq`, { stored: "fr", languages: ["de"] })).toBe("/fr/faq");
    });

    it("lets a stored English choice keep English", () => {
        expect(visit(`${site}/faq`, { stored: "en", languages: ["de"] })).toBeUndefined();
    });

    it("does not redirect for an unknown stored choice", () => {
        expect(visit(`${site}/faq`, { stored: "xx", languages: ["es"] })).toBeUndefined();
    });

    it("uses the first supported browser language, including region tags", () => {
        expect(visit(`${site}/faq`, { languages: ["nl-NL", "pt-BR", "de"] })).toBe("/pt/faq");
        expect(visit(`${site}/faq`, { languages: ["ja", "ZH-hans-CN"] })).toBe("/zh/faq");
    });

    it("opens Traditional Chinese for Taiwan, Hong Kong, Macau and Hant tags", () => {
        for (const tag of ["zh-TW", "zh-HK", "zh-MO", "zh-Hant", "zh-Hant-TW", "zh-hant-HK"]) {
            expect(visit(`${site}/faq`, { languages: [tag] }), tag).toBe("/zh-hant/faq");
        }
        for (const tag of ["zh", "zh-CN", "zh-SG", "zh-Hans-HK"]) {
            expect(visit(`${site}/faq`, { languages: [tag] }), tag).toBe("/zh/faq");
        }
        expect(visit(`${site}/faq`, { stored: "zh-hant", languages: ["zh-CN"] })).toBe(
            "/zh-hant/faq"
        );
        expect(visit(`${site}/zh-hant/faq`, { stored: "de" })).toBeUndefined();
    });

    it("stays on English when English is the first supported language", () => {
        expect(visit(`${site}/faq`, { languages: ["en-GB", "de"] })).toBeUndefined();
        expect(visit(`${site}/faq`, { languages: ["ja"] })).toBeUndefined();
    });

    it("leaves already-localized paths alone", () => {
        expect(visit(`${site}/de/faq`, { stored: "fr" })).toBeUndefined();
    });

    it("skips file paths except the Marmot guide", () => {
        expect(visit(`${site}/docs/index.json`, { stored: "de" })).toBeUndefined();
        expect(visit(`${site}/favicon.ico`, { stored: "de" })).toBeUndefined();
        expect(visit(`${site}/design-system`, { stored: "de" })).toBeUndefined();
        expect(visit(`${site}/docs/marmot/README.md`, { stored: "de" })).toBe(
            "/de/docs/marmot/README.md"
        );
    });

    it("skips visits coming from the same site", () => {
        expect(visit(`${site}/faq`, { stored: "de", referrer: `${site}/` })).toBeUndefined();
        expect(visit(`${site}/faq`, { stored: "de", referrer: "https://example.com/" })).toBe(
            "/de/faq"
        );
        expect(visit(`${site}/faq`, { stored: "de", referrer: "not a url" })).toBe("/de/faq");
    });

    it("falls back to browser languages when storage is unavailable", () => {
        expect(visit(`${site}/faq`, { blocked: true, languages: ["it"] })).toBe("/it/faq");
    });

    it("keeps query and hash", () => {
        expect(visit(`${site}/download?x=1#top`, { stored: "de" })).toBe("/de/download?x=1#top");
    });

    it("sends the root path to the bare locale path", () => {
        expect(visit(`${site}/`, { stored: "de" })).toBe("/de");
        expect(visit(`${site}/?a=b`, { stored: "de" })).toBe("/de?a=b");
    });
});
