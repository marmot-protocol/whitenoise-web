import { describe, expect, it } from "vitest";
import { documentationIndex, localizedDocumentationIndex } from "#lib/server/user-documentation.js";
import { entries, GET as GETLocalized } from "../index.[locale].json/+server";
import { GET as GETEnglish } from "./+server";

const event = (locale: string) => ({ params: { locale } }) as Parameters<typeof GETLocalized>[0];

describe("localized documentation search index", () => {
    it("keeps /docs/index.json in English", async () => {
        const body = await GETEnglish().json();
        expect(body).toEqual({ version: 1, pages: documentationIndex() });
        expect(JSON.stringify(await localizedDocumentationIndex("en"))).toBe(
            JSON.stringify(documentationIndex())
        );
    });

    it("prerenders every non-default locale", () => {
        const locales = (entries as () => { locale: string }[])().map((entry) => entry.locale);
        expect(locales).toContain("de");
        expect(locales).not.toContain("en");
    });

    it("serves the same shape with translated search text", async () => {
        const response = await GETLocalized(event("de"));
        const body = await (response as Response).json();
        const english = documentationIndex();
        expect(body.version).toBe(1);
        expect(body.pages.map((page: { slug: string }) => page.slug)).toEqual(
            english.map((page) => page.slug)
        );
        expect(Object.keys(body.pages[0]).sort()).toEqual(Object.keys(english[0]).sort());
        expect(
            body.pages.some(
                (page: { searchText: string }, index: number) =>
                    page.searchText !== english[index].searchText
            )
        ).toBe(true);
        expect((response as Response).headers.get("Access-Control-Allow-Origin")).toBe("*");
    });

    it("returns 404 for English and unknown locales", async () => {
        await expect(GETLocalized(event("en"))).rejects.toMatchObject({ status: 404 });
        await expect(GETLocalized(event("xx"))).rejects.toMatchObject({ status: 404 });
    });
});
