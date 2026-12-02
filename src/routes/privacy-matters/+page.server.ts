import { splitLocale } from "#lib/i18n/index.js";
import { messagesFor } from "#lib/server/messages.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = ({ url }) => ({
    messages: messagesFor(splitLocale(url.pathname).locale, "privacyMatters"),
});
