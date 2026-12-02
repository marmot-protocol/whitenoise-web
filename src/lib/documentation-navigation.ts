import { agentRuntimes } from "#lib/documentation.js";
import { splitLocale } from "#lib/i18n/index.js";

export type GuideArea = "agents" | "builders" | "marmot" | "documentation";

/**
 * Where each guide lives. Its title, navigation label and description are messages under
 * `guides.<area>` in the common namespace.
 */
export const guideInfo: Record<GuideArea, { path: string }> = {
    documentation: { path: "/docs" },
    agents: { path: "/agents" },
    builders: { path: "/build" },
    marmot: { path: "/docs/marmot/README.md" },
};

/** Message keys for a guide's title, section navigation label and description. */
export function guideMessageKeys(area: GuideArea) {
    return {
        title: `guides.${area}.title`,
        navigationLabel: `guides.${area}.navigationLabel`,
        description: `guides.${area}.description`,
    };
}

// Section names are messages; product and runtime names are the same in every language.
type Section = [id: string, label: { key: string } | { name: string }];
const named = (name: string) => ({ name });
const sections: Record<GuideArea, Section[]> = {
    documentation: [
        ["get-started", { key: "getStarted" }],
        ["using", { key: "using" }],
        ["settings", { key: "settings" }],
        ["troubleshooting", { key: "troubleshooting" }],
        ["agents", { key: "agents" }],
        ["build", { key: "build" }],
    ],
    agents: [
        ["getting-started", { key: "gettingStarted" }],
        ["hermes", named("Hermes")],
        ["openclaw", named("OpenClaw")],
        ["codex", named("Codex")],
        ["claude", named("Claude")],
        ["opencode", named("OpenCode")],
        ["pi", named("Pi")],
        ["goose", named("Goose")],
    ],
    builders: [
        ["getting-started", { key: "gettingStarted" }],
        ["choosing-marmot", { key: "choosingMarmot" }],
        ["mdk", named("MDK")],
        ["typescript", named("TypeScript")],
        ["client-flow", { key: "clientFlow" }],
        ["protocol-basics", { key: "protocolBasics" }],
        ["repositories-heading", { key: "repositories" }],
    ],
    marmot: [
        ["getting-started", { key: "gettingStarted" }],
        ["identity", { key: "identity" }],
        ["groups-and-encryption", { key: "groupsAndEncryption" }],
        ["message-delivery", { key: "messageDelivery" }],
    ],
};

/** A guide section link: `message` is a common message key, `name` a literal product name. */
export type GuideLink = { id: string; href: string; message?: string; name?: string };

function linksFor(area: GuideArea): GuideLink[] {
    return sections[area].map(([id, label]) => ({
        id,
        href: `${guideInfo[area].path}#${id}`,
        ...("key" in label ? { message: `guides.${area}.sections.${label.key}` } : label),
    }));
}
export const guideLinks: Record<GuideArea, GuideLink[]> = {
    documentation: linksFor("documentation"),
    agents: linksFor("agents"),
    builders: linksFor("builders"),
    marmot: linksFor("marmot"),
};

/** The active section of a guide. Localized paths such as `/de/agents` count as `/agents`. */
export function activeGuide(area: GuideArea, localizedPathname: string, hash: string): string {
    const pathname = splitLocale(localizedPathname).path;
    if (pathname === guideInfo[area].path) {
        return guideLinks[area].find((link) => hash === `#${link.id}`)?.id || "getting-started";
    }
    if (area === "agents") {
        return (
            agentRuntimes.find(
                (runtime) =>
                    pathname === `/agents/${runtime}` ||
                    pathname.startsWith(`/agents/${runtime}/`) ||
                    pathname.startsWith(`/docs/mdk/integrations/${runtime}/`)
            ) || "getting-started"
        );
    }
    if (area === "builders" && pathname.startsWith("/docs/mdk/")) return "mdk";
    return "getting-started";
}

/** The last section reaching the reading line stays active until the next arrives. */
export function guideAtPosition(sections: { id: string; top: number }[], readingLine: number) {
    let current = sections[0]?.id;
    for (const section of sections) {
        if (section.top > readingLine) break;
        current = section.id;
    }
    return current;
}
