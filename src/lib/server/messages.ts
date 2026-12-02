import { error } from "@sveltejs/kit";
import { DEFAULT_LOCALE, type Locale, type Messages, mergeMessages } from "#lib/i18n/index.js";

// Each language has one JSON file per area of the site: messages/<locale>/<namespace>.json.
const files = import.meta.glob<Messages>("../i18n/messages/*/*.json", {
    eager: true,
    import: "default",
});

function read(locale: Locale, namespace: string): Messages | undefined {
    return files[`../i18n/messages/${locale}/${namespace}.json`];
}

/** Messages for one area in `locale`, with English filling any gap. */
export function messagesFor(locale: Locale, namespace: string): Messages {
    const english = read(DEFAULT_LOCALE, namespace);
    if (!english) throw new Error(`Unknown message namespace: ${namespace}`);
    return locale === DEFAULT_LOCALE ? english : mergeMessages(english, read(locale, namespace));
}

type ErrorCode =
    | "contentUnavailable"
    | "documentationNotFound"
    | "blogPostNotFound"
    | "agentGuideNotFound";

/**
 * Stops a page load with an error the error page can show in the visitor's language. The
 * message stays English for logs and clients that do not read the code.
 */
export function pageError(status: number, code: ErrorCode): never {
    const messages = messagesFor(DEFAULT_LOCALE, "common").error as { messages: Messages };
    error(status, { message: String(messages.messages[code]), code });
}
