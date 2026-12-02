import { describe, expect, it, vi } from "vitest";

vi.mock("#lib/content/documentation-captures.json", () => ({
    default: [
        {
            url: "/docs/android/chats.png",
            presentation: { url: "/docs/android/chats.svg" },
            locales: {
                de: {
                    dimensions: { width: 1080, height: 2400 },
                    presentation: { crop: { width: 200, height: 280 }, alt: "Neue Nachricht" },
                },
            },
        },
        { url: "/docs/ios/chats.png" },
    ],
}));

import { renderDocumentation } from "./docs-markdown";
import { headingIdsOf, localizedCaptureUrl, localizedRenderOptions } from "./localized-content";

describe("localized documentation rendering", () => {
    it("keeps the English heading IDs in a translation", () => {
        const english = "# Relays\n\n## Add a relay\n\n## Remove a relay\n";
        const german = "# Relays\n\n## Ein Relay hinzufügen\n\n## Ein Relay entfernen\n";
        const ids = headingIdsOf(english);
        expect(ids).toContain("add-a-relay");
        const { html } = renderDocumentation(german, { headingIds: ids });
        expect(html).toContain('id="add-a-relay"');
        expect(html).toContain('id="remove-a-relay"');
        expect(html).not.toContain('id="ein-relay-hinzufügen"');
    });

    it("localizes page links and uses a language's own screenshot only when captured", () => {
        const { html } = renderDocumentation(
            "[Relays](/docs/settings/relays) [Feed](/llms.txt)\n\n![Chats](/docs/android/chats.png)\n\n![Chats](/docs/ios/chats.png)",
            localizedRenderOptions("de")
        );
        expect(html).toContain('href="/de/docs/settings/relays"');
        expect(html).toContain('href="/llms.txt"');
        expect(html).toContain('src="/docs/android/de/chats.png"');
        expect(html).toContain('src="/docs/ios/chats.png"');
    });

    it("uses the localized crop dimensions and alt text", () => {
        const { html } = renderDocumentation(
            '<img src="/docs/android/chats.svg" width="270" height="250" alt="Chats" />',
            localizedRenderOptions("de")
        );
        expect(html).toContain('src="/docs/android/de/chats.svg"');
        expect(html).toContain('width="200" height="280" alt="Neue Nachricht"');
    });

    it("falls back to the English capture", () => {
        expect(localizedCaptureUrl("/docs/android/chats.svg", "de")).toBe(
            "/docs/android/de/chats.svg"
        );
        expect(localizedCaptureUrl("/docs/android/chats.png", "fr")).toBe(
            "/docs/android/chats.png"
        );
        expect(localizedCaptureUrl("/docs/ios/chats.png", "de")).toBe("/docs/ios/chats.png");
        expect(localizedCaptureUrl("/docs/android/unknown.png", "de")).toBe(
            "/docs/android/unknown.png"
        );
    });
});
