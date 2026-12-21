import { describe, expect, it } from "vitest";
import {
    guideFilters,
    guideIndexUrl,
    guideReturnUrl,
    withGuideContext,
} from "./documentation-browsing";

describe("guide browsing context", () => {
    it("roundtrips platform, query and the selected row without changing the destination", () => {
        const context = guideIndexUrl("linux", "photos & files", "using/media/linux");
        const link = new URL(
            withGuideContext("/docs/using/media/linux", context),
            "https://www.whitenoise.chat"
        );
        expect(link.pathname).toBe("/docs/using/media/linux");
        expect(guideReturnUrl(link.searchParams.get("guides"), "linux")).toBe(context);
        expect(guideFilters(new URL(context, link))).toEqual({
            platform: "linux",
            query: "photos & files",
        });
        expect(context).toContain("#guide-using-media-linux");
        expect(guideReturnUrl(null, "linux")).toBe("/docs?platform=linux");
    });
    it("keeps macOS as its own guide filter", () => {
        expect(guideFilters(new URL("https://www.whitenoise.chat/docs?platform=macos"))).toEqual({
            platform: "macos",
            query: "",
        });
        expect(guideReturnUrl(null, "macos")).toBe("/docs?platform=macos");
    });
    it("rejects external or unrelated return destinations and unexpected fragments", () => {
        for (const value of [
            "https://other.example/docs",
            "//other.example/docs",
            "/privacy",
            "javascript:alert(1)",
        ])
            expect(guideReturnUrl(value, "linux")).toBe("/docs?platform=linux");
        expect(guideReturnUrl("/docs?platform=bad&q=help#unknown", "ios")).toBe("/docs?q=help");
    });
    it("defaults to Android and leaves the unfiltered index URL short", () => {
        expect(guideFilters(new URL("https://www.whitenoise.chat/docs"))).toEqual({
            platform: "android",
            query: "",
        });
        expect(guideIndexUrl("android", "")).toBe("/docs");
    });

    it("keeps the guide index in the reader's language", () => {
        expect(guideIndexUrl("android", "", undefined, "de")).toBe("/de/docs");
        expect(guideIndexUrl("ios", "relay", "settings/relays", "fr")).toBe(
            "/fr/docs?platform=ios&q=relay#guide-settings-relays"
        );
        expect(guideReturnUrl("/de/docs?platform=linux#guide-using-media-linux", "ios", "de")).toBe(
            "/de/docs?platform=linux#guide-using-media-linux"
        );
        expect(guideReturnUrl(null, "ios", "es")).toBe("/es/docs?platform=ios");
        expect(withGuideContext("/de/docs/settings/relays", "/de/docs?q=x")).toBe(
            "/de/docs/settings/relays?guides=%2Fde%2Fdocs%3Fq%3Dx"
        );
    });
});
