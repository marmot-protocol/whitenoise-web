import { guideInfo } from "#lib/documentation-navigation.js";

// Copy sources and verification requirements are recorded in README.md.
// The question, answer and link text live in the faq message namespace under
// `groups.<group>.items.<item>`; this file holds only the order, anchors and links.
// The visible answers and the FAQ structured data use the same messages.

type FaqEntry = { key: string; featured?: boolean; href?: string; external?: boolean };

const faqStructure: { id: string; key: string; items: FaqEntry[] }[] = [
    {
        id: "getting-started",
        key: "gettingStarted",
        items: [
            { key: "free", featured: true },
            { key: "funding", featured: true, href: "/contribute" },
            { key: "devices", featured: true, href: "/download" },
            { key: "startChat", featured: true, href: "/download#first-message" },
            { key: "missingInvitation", href: "/docs/troubleshooting/invitations" },
            { key: "nostrAccount" },
            { key: "multipleDevices", href: "/docs/marmot/ideas/multi-device.md" },
        ],
    },
    {
        id: "privacy-and-identity",
        key: "privacyAndIdentity",
        items: [
            { key: "readers", featured: true },
            { key: "visibility" },
            { key: "storage", href: "/privacy" },
            { key: "lostKey" },
            { key: "dataCollection", href: "/privacy" },
        ],
    },
    {
        id: "groups-and-network",
        key: "groupsAndNetwork",
        items: [
            { key: "relay" },
            { key: "relayOffline" },
            { key: "chooseRelays", href: "/docs/settings/relays" },
            { key: "connection", href: "/docs/troubleshooting/connection" },
            { key: "admins" },
        ],
    },
    {
        id: "agents",
        key: "agents",
        items: [
            { key: "supportedAgents", featured: true, href: guideInfo.agents.path },
            { key: "agentEncryption" },
        ],
    },
];

type FaqText = { question: string; answer: string; link?: string };
export type FaqMessages = {
    groups: Record<string, { title: string; items: Record<string, FaqText> }>;
};

export type Faq = {
    featured?: boolean;
    question: string;
    answer: string;
    /** `href` is the English path; pages localize it. */
    link?: { label: string; href: string; external?: boolean };
};
export type FaqGroup = { id: string; title: string; items: Faq[] };

/** Combine the FAQ structure with the text of one language's faq namespace. */
export function faqGroupsFrom(messages: FaqMessages): FaqGroup[] {
    return faqStructure.map((group) => {
        const text = messages.groups[group.key];
        if (!text) throw new Error(`Missing FAQ group text: ${group.key}`);
        return {
            id: group.id,
            title: text.title,
            items: group.items.map((entry) => {
                const item = text.items[entry.key];
                if (!item) throw new Error(`Missing FAQ text: ${group.key}.${entry.key}`);
                return {
                    featured: entry.featured,
                    question: item.question,
                    answer: item.answer,
                    ...(entry.href && item.link
                        ? {
                              link: {
                                  label: item.link,
                                  href: entry.href,
                                  ...(entry.external ? { external: true } : {}),
                              },
                          }
                        : {}),
                };
            }),
        };
    });
}

export function featuredFaqs(groups: FaqGroup[]) {
    return groups.flatMap((group) => group.items).filter((faq) => faq.featured);
}

export function faqSchema(items: Faq[], inLanguage?: string) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        ...(inLanguage ? { inLanguage } : {}),
        mainEntity: items.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    };
}
