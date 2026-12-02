import { describe, expect, it } from "vitest";
import {
    alternatePaths,
    formatMessage,
    isLocalizablePath,
    LOCALE_STORAGE_KEY,
    LOCALES,
    languageLinks,
    localizeHtmlLinks,
    localizePath,
    mergeMessages,
    messageParts,
    rememberLocale,
    splitLocale,
} from "./index";

describe("language paths", () => {
    it("splits a language prefix from the page path", () => {
        expect(splitLocale("/de/docs")).toEqual({ locale: "de", path: "/docs" });
        expect(splitLocale("/de")).toEqual({ locale: "de", path: "/" });
        expect(splitLocale("/docs")).toEqual({ locale: "en", path: "/docs" });
        expect(splitLocale("/en/docs")).toEqual({ locale: "en", path: "/en/docs" });
        expect(splitLocale("/design-system")).toEqual({ locale: "en", path: "/design-system" });
        expect(splitLocale("/zh-hant/docs")).toEqual({ locale: "zh-hant", path: "/docs" });
        expect(splitLocale("/zh-hant")).toEqual({ locale: "zh-hant", path: "/" });
    });

    it("prefixes pages but never files, endpoints or external links", () => {
        expect(localizePath("/", "de")).toBe("/de");
        expect(localizePath("/?ref=x", "de")).toBe("/de?ref=x");
        expect(localizePath("/#faqs", "de")).toBe("/de#faqs");
        expect(localizePath("/de?ref=x#faqs", "fr")).toBe("/fr?ref=x#faqs");
        expect(localizePath("/download#first-message", "fr")).toBe("/fr/download#first-message");
        expect(localizePath("/docs?platform=ios", "zh")).toBe("/zh/docs?platform=ios");
        expect(localizePath("/zh/faq", "zh-hant")).toBe("/zh-hant/faq");
        expect(localizePath("/zh-hant/", "de")).toBe("/de");
        expect(localizePath("/zh-hant/docs/marmot/README.md", "en")).toBe("/docs/marmot/README.md");
        expect(localizePath("/de/docs", "es")).toBe("/es/docs");
        expect(localizePath("/de/docs", "en")).toBe("/docs");
        expect(localizePath("/docs", "xx")).toBe("/docs");
        for (const path of [
            "/images/og.png",
            "/llms.txt",
            "/design-system",
            "/docs/index.json",
            "/docs/settings/relays.md",
            "/.well-known/agent-skills/index.json",
            "/_app/immutable/x.js",
            "/docs/mdk/README.md",
            "/docs/marmot/ideas/multi-device.md",
            "https://github.com/marmot-protocol",
            "//example.com/x",
            "#section",
            "mailto:a@example.com",
        ]) {
            expect(localizePath(path, "de"), path).toBe(path);
            expect(isLocalizablePath(path), path).toBe(false);
        }
    });

    it("treats the Marmot Protocol guide as the one translated page with an extension", () => {
        expect(localizePath("/docs/marmot/README.md", "de")).toBe("/de/docs/marmot/README.md");
        expect(localizePath("/de/docs/marmot/README.md", "en")).toBe("/docs/marmot/README.md");
    });

    it("rewrites only root-relative links in rendered HTML", () => {
        const html =
            '<a href="/docs/settings/relays">Relays</a> <a class="x" href="https://example.com/a">x</a> <img src="/docs/android/chats.png"> <a href="/llms.txt">t</a>';
        expect(localizeHtmlLinks(html, "de")).toBe(
            '<a href="/de/docs/settings/relays">Relays</a> <a class="x" href="https://example.com/a">x</a> <img src="/docs/android/chats.png"> <a href="/llms.txt">t</a>'
        );
        expect(localizeHtmlLinks(html, "en")).toBe(html);
    });

    it("lists every language's URL for alternates", () => {
        const alternates = alternatePaths("/faq");
        expect(alternates).toHaveLength(LOCALES.length);
        expect(alternates[0]).toEqual({ locale: "en", lang: "en", path: "/faq" });
        expect(alternates).toContainEqual({ locale: "pt", lang: "pt-BR", path: "/pt/faq" });
        expect(alternates).toContainEqual({ locale: "zh", lang: "zh-Hans", path: "/zh/faq" });
    });
});

describe("language menu", () => {
    it("keeps the page, query and fragment when switching language", () => {
        const links = languageLinks("/de/docs/settings/relays", "?platform=ios", "#add");
        expect(links.find((link) => link.current)?.code).toBe("de");
        expect(links.filter((link) => link.current)).toHaveLength(1);
        expect(links.find((link) => link.code === "en")?.href).toBe(
            "/docs/settings/relays?platform=ios#add"
        );
        expect(links.find((link) => link.code === "fi")).toMatchObject({
            href: "/fi/docs/settings/relays?platform=ios#add",
            lang: "fi",
            name: "Suomi",
        });
        expect(languageLinks("/").find((link) => link.code === "ru")?.href).toBe("/ru");
    });

    it("remembers the choice and tolerates blocked storage", () => {
        const saved: [string, string][] = [];
        rememberLocale("tr", { setItem: (key, value) => saved.push([key, value]) });
        expect(saved).toEqual([[LOCALE_STORAGE_KEY, "tr"]]);
        expect(() =>
            rememberLocale("tr", {
                setItem: () => {
                    throw new Error("SecurityError");
                },
            })
        ).not.toThrow();
    });
});

describe("messages", () => {
    it("falls back to English for missing, empty or mistyped translations", () => {
        const english = {
            title: "Title",
            nested: { a: "A", b: "B" },
            list: ["one", "two"],
            groups: [{ name: "first" }],
        };
        expect(
            mergeMessages(english, {
                title: "Titel",
                nested: { a: " ", extra: "x" },
                list: ["eins"],
                groups: "wrong",
            })
        ).toEqual({
            title: "Titel",
            nested: { a: "A", b: "B" },
            list: ["eins", "two"],
            groups: [{ name: "first" }],
        });
        expect(mergeMessages(english, undefined)).toEqual(english);
    });

    it("fills placeholders and splits slots for templates", () => {
        expect(formatMessage("{title} on {platform}", { title: "Relays", platform: "iOS" })).toBe(
            "Relays on iOS"
        );
        expect(formatMessage("Hello {name}")).toBe("Hello {name}");
        expect(messageParts("Open {settings}, then {accept}.")).toEqual([
            { text: "Open " },
            { text: "", slot: "settings" },
            { text: ", then " },
            { text: "", slot: "accept" },
            { text: "." },
        ]);
        expect(messageParts("{link}")).toEqual([{ text: "", slot: "link" }]);
    });
});
