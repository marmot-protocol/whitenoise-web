import { describe, expect, it } from "vitest";
import locales from "#lib/i18n/locales.json";
import { GET } from "./+server";

describe("docs sitemap GET", () => {
    it("lists every language of each guide with hreflang alternates", async () => {
        const response = GET();
        const xml = await response.text();
        expect(response.headers.get("Content-Type")).toBe("application/xml");
        expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
        expect(xml).toContain("<loc>https://www.whitenoise.chat/docs</loc>");
        expect(xml).toContain("<loc>https://www.whitenoise.chat/de/docs</loc>");
        const entry = xml.match(
            /<url><loc>https:\/\/www\.whitenoise\.chat\/de\/docs<\/loc>.*?<\/url>/
        )?.[0];
        expect(entry).toBeTruthy();
        for (const { lang, code } of locales.locales) {
            const href = code === "en" ? "/docs" : `/${code}/docs`;
            expect(entry).toContain(
                `<xhtml:link rel="alternate" hreflang="${lang}" href="https://www.whitenoise.chat${href}"/>`
            );
        }
        expect(entry).toContain(
            '<xhtml:link rel="alternate" hreflang="x-default" href="https://www.whitenoise.chat/docs"/>'
        );
        expect(xml).toContain('hreflang="pt-BR"');
        expect(xml).toContain('hreflang="zh-Hans"');
        expect(xml).toContain('hreflang="zh-Hant"');
    });
});
