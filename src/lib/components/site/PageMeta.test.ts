import { render } from "svelte/server";
import { describe, expect, it, vi } from "vitest";

const page = vi.hoisted(() => ({ data: { locale: "en" } as Record<string, unknown> }));
vi.mock("$app/state", () => ({ page }));

import { LOCALES } from "#lib/i18n/index.js";
import PageMeta from "./PageMeta.svelte";

describe("PageMeta head markup", () => {
    it("gives indexable pages a canonical URL and complete link-preview metadata", () => {
        const { head } = render(PageMeta, {
            props: { title: "Download", description: "Get the app.", path: "/download" },
        });

        expect(head).toContain("<title>Download — White Noise</title>");
        expect(head).toContain('<link rel="canonical" href="https://www.whitenoise.chat/download"');
        expect(head).toContain('property="og:url" content="https://www.whitenoise.chat/download"');
        expect(head).toContain(
            'property="og:image" content="https://www.whitenoise.chat/images/og_preview@1x.png"'
        );
        expect(head).toContain('name="twitter:card" content="summary_large_image"');
        expect(head).not.toContain('name="robots"');
    });

    it("points a translated page at its own URL and lists every language", () => {
        page.data = { locale: "de" };
        try {
            const { head } = render(PageMeta, {
                props: { title: "Download", description: "App holen.", path: "/download" },
            });
            expect(head).toContain(
                '<link rel="canonical" href="https://www.whitenoise.chat/de/download"'
            );
            expect(head).toContain('property="og:locale" content="de_DE"');
            expect(head).toContain(
                '<link rel="alternate" hreflang="en" href="https://www.whitenoise.chat/download"'
            );
            expect(head).toContain(
                '<link rel="alternate" hreflang="pt-BR" href="https://www.whitenoise.chat/pt/download"'
            );
            expect(head).toContain(
                '<link rel="alternate" hreflang="x-default" href="https://www.whitenoise.chat/download"'
            );
            expect(head).toContain(
                '<link rel="alternate" hreflang="zh-Hant" href="https://www.whitenoise.chat/zh-hant/download"'
            );
            // Every language plus x-default.
            expect(head.match(/rel="alternate"/g)).toHaveLength(LOCALES.length + 1);
        } finally {
            page.data = { locale: "en" };
        }
    });

    it("keeps excluded pages out of search without claiming a canonical URL", () => {
        const { head } = render(PageMeta, {
            props: { title: "Page not found", path: "/missing", robots: "noindex" },
        });

        expect(head).toContain('<meta name="robots" content="noindex"');
        expect(head).not.toContain('rel="canonical"');
        expect(head).not.toContain("og:url");
    });
});
