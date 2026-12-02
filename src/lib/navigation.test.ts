import { describe, expect, it } from "vitest";
import { lookupMessage } from "./i18n/index";
import common from "./i18n/messages/en/common.json";
import { currentGuideArea, isActiveDestination, currentPageLabel as labelOf } from "./navigation";

const currentPageLabel = (pathname: string) =>
    labelOf(pathname, (key) => String(lookupMessage(common, key)));

describe("site navigation", () => {
    it("keeps nested pages under their destination without matching unrelated prefixes", () => {
        expect(isActiveDestination("/blog/article", "/blog")).toBe(true);
        expect(isActiveDestination("/blog", "/blog")).toBe(true);
        expect(isActiveDestination("/blogger", "/blog")).toBe(false);
        expect(isActiveDestination("/privacy-matters", "/privacy")).toBe(false);
        expect(currentPageLabel("/privacy-matters")).toBe("Privacy Matters");
        expect(currentPageLabel("/privacy")).toBe("Privacy Policy");
        expect(currentPageLabel("/terms")).toBe("Terms of Service");
        expect(currentPageLabel("/download")).toBe("Download");
    });

    it("recognizes legacy documentation destinations and runtime pages", () => {
        expect(isActiveDestination("/docs/mdk/README.md", "/docs")).toBe(false);
        expect(isActiveDestination("/docs/settings/android", "/docs")).toBe(true);
        expect(currentPageLabel("/docs/mdk/README.md")).toBe("For developers");
        expect(currentPageLabel("/docs/marmot/features/multi-device.md")).toBe("Marmot Protocol");
        expect(currentPageLabel("/agents/hermes")).toBe("Agents");
        expect(currentPageLabel("/docs/mdk-other/README.md")).toBe("Documentation");
    });

    it("provides compact labels for non-navigation pages without mislabeling unknown pages", () => {
        expect(currentPageLabel("/")).toBe("Home");
        expect(currentPageLabel("/design-system")).toBe("Design system");
        expect(currentPageLabel("/missing")).toBe("");
    });

    it("mounts guide navigation only where its local section targets exist", () => {
        expect(currentGuideArea("/docs/settings/android")).toBe("documentation");
        expect(currentGuideArea("/docs/unknown/topic")).toBeUndefined();
        expect(currentGuideArea("/agents")).toBe("agents");
        expect(currentGuideArea("/build")).toBe("builders");
        expect(currentGuideArea("/docs/marmot/README.md")).toBe("marmot");
        expect(currentGuideArea("/agents/hermes")).toBeUndefined();
        expect(currentGuideArea("/docs/mdk/README.md")).toBeUndefined();
        expect(currentGuideArea("/docs/marmot/features/multi-device.md")).toBeUndefined();
    });

    it("treats a language prefix as the same destination", () => {
        expect(isActiveDestination("/de/blog/article", "/blog")).toBe(true);
        expect(isActiveDestination("/de", "/download")).toBe(false);
        expect(isActiveDestination("/de/docs/marmot/README.md", "/docs")).toBe(false);
        expect(isActiveDestination("/fr/docs/settings/relays", "/docs")).toBe(true);
        expect(currentPageLabel("/de")).toBe("Home");
        expect(currentPageLabel("/de/privacy")).toBe("Privacy Policy");
        expect(currentPageLabel("/zh/agents/hermes")).toBe("Agents");
        expect(currentPageLabel("/de/missing")).toBe("");
        expect(currentGuideArea("/de/docs/settings/android")).toBe("documentation");
        expect(currentGuideArea("/es/build")).toBe("builders");
        expect(currentGuideArea("/de/docs/marmot/README.md")).toBe("marmot");
        expect(currentGuideArea("/de/agents/hermes")).toBeUndefined();
    });

    it("passes the message key, not English text, to the label lookup", () => {
        expect(labelOf("/de/canary", (key) => `[${key}]`)).toBe("[navigation.canary]");
        expect(labelOf("/de/build", (key) => `[${key}]`)).toBe("[guides.builders.title]");
    });
});
