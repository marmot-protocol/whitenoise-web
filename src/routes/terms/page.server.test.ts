import { describe, expect, it } from "vitest";
import { load } from "./+page.server";

describe("legal page navigation", () => {
    it("preserves the introduction and gives every contents link a unique section target", async () => {
        const data = await load({
            url: new URL("https://www.whitenoise.chat/terms"),
        } as Parameters<typeof load>[0]);
        if (!data) throw new Error("Missing legal page data");
        expect(data.introductionHtml).toContain("<h1>");
        expect(data.introductionHtml).toContain("October 13, 2026");
        expect(data.sections.length).toBe(20);
        expect(new Set(data.sections.map((section: { id: string }) => section.id)).size).toBe(20);
        for (const section of data.sections) {
            expect(data.sectionsHtml).toContain(`<h2 id="${section.id}">${section.title}</h2>`);
        }
        expect(data.sectionsHtml).not.toContain("<h1>");
        expect(data.translated).toBe(false);
    });
});
