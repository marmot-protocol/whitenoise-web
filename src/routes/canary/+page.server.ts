import { nip19 } from "nostr-tools";
import { splitLocale } from "#lib/i18n/index.js";
import { messagesFor, pageError } from "#lib/server/messages.js";
import { fetchCanaryAttestations } from "#lib/server/nostr.js";
import type { PageServerLoad } from "./$types";

// Published statements keep their original wording.
const fallbackStatement = [
    "As of March 30, 2026, Internet Privacy Foundation has not received any national security letters, FISA court orders, or gagged legal demands requiring us to conceal their existence.",
    "As of March 30, 2026, Internet Privacy Foundation has not been compelled to install backdoors, weaken encryption, or modify White Noise to facilitate surveillance.",
];

function formatNostrLink(id: string): string {
    return `https://njump.me/${nip19.noteEncode(id)}`;
}

export const load: PageServerLoad = async ({ url }) => {
    const attestations = await fetchCanaryAttestations().catch((cause: unknown) => {
        console.error("[content] Content request failed", cause);
        pageError(503, "contentUnavailable");
    });

    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "canary"),
        fallbackStatement,
        attestations: attestations.map((attestation) => ({
            ...attestation,
            url: formatNostrLink(attestation.id),
        })),
    };
};

export const prerender = false;
