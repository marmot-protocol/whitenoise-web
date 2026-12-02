import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import locales from "#lib/i18n/locales.json";

const { fetchBlogPostsCachedMock } = vi.hoisted(() => ({
    fetchBlogPostsCachedMock: vi.fn(),
}));

vi.mock("#lib/server/nostr.js", () => ({
    fetchBlogPostsCached: fetchBlogPostsCachedMock,
}));

import { GET } from "./+server";

function createRequestEvent(): Parameters<typeof GET>[0] {
    return {} as Parameters<typeof GET>[0];
}

describe("sitemap GET", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-03-23T12:00:00Z"));
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("includes static pages and dynamic blog entries", async () => {
        fetchBlogPostsCachedMock.mockResolvedValue([
            {
                content: "hello",
                createdAt: 1_700_000_000,
                dTag: "blog-post",
                id: "1",
                image: null,
                naddr: "naddr1blog",
                pubkey: "pubkey",
                publishedAt: 1_700_100_000,
                summary: null,
                tags: [],
                title: "Blog",
            },
        ]);

        const response = await GET(createRequestEvent());
        const xml = await response.text();

        expect(response.headers.get("Content-Type")).toBe("application/xml");
        expect(response.headers.get("Cache-Control")).toBe("max-age=86400");
        expect(xml).toContain("<loc>https://www.whitenoise.chat/build</loc>");
        expect(xml).toContain("<loc>https://www.whitenoise.chat/terms</loc>");
        expect(xml).toContain("<loc>https://www.whitenoise.chat/download</loc>");
        expect(xml).toContain("<loc>https://www.whitenoise.chat/blog/naddr1blog</loc>");
        expect(xml).toContain("<lastmod>2023-11-14</lastmod>");
    });

    it("lists every language of each page with hreflang alternates", async () => {
        fetchBlogPostsCachedMock.mockResolvedValue([
            {
                createdAt: 1_700_000_000,
                naddr: "naddr1blog",
            },
        ]);

        const xml = await (await GET(createRequestEvent())).text();

        expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
        for (const path of ["/download", "/blog/naddr1blog", "/docs/marmot/README.md"]) {
            for (const { code, lang } of locales.locales) {
                const href = `https://www.whitenoise.chat${code === "en" ? "" : `/${code}`}${path}`;
                expect(xml).toContain(`<loc>${href}</loc>`);
                expect(xml).toContain(
                    `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`
                );
            }
        }
        expect(xml).toContain(
            '<xhtml:link rel="alternate" hreflang="x-default" href="https://www.whitenoise.chat/download"/>'
        );
        expect(xml).toContain("<loc>https://www.whitenoise.chat/de</loc>");
        // Language entries keep their own changefreq, priority and lastmod.
        const german = xml.match(/<url>\s*<loc>[^<]*\/de\/blog\/naddr1blog<\/loc>.*?<\/url>/s)?.[0];
        expect(german).toContain("<lastmod>2023-11-14</lastmod>");
        expect(german).toContain("<priority>0.6</priority>");
        // Non-localizable files are not prefixed.
        expect(xml).not.toContain("/de/docs/mdk/");
    });

    it("escapes blog urls in the generated xml", async () => {
        fetchBlogPostsCachedMock.mockResolvedValue([
            {
                content: "hello",
                createdAt: 1_700_000_000,
                dTag: "blog-post",
                id: "1",
                image: null,
                naddr: "naddr&<>\"'",
                pubkey: "pubkey",
                publishedAt: null,
                summary: null,
                tags: [],
                title: "Blog",
            },
        ]);

        const response = await GET(createRequestEvent());
        const xml = await response.text();

        expect(xml).toContain(
            "<loc>https://www.whitenoise.chat/blog/naddr&amp;&lt;&gt;&quot;&apos;</loc>"
        );
    });

    it("returns a retryable failure instead of publishing an incomplete sitemap", async () => {
        fetchBlogPostsCachedMock.mockRejectedValue(new Error("relay down"));

        await expect(GET(createRequestEvent())).rejects.toMatchObject({ status: 503 });
    });
});
