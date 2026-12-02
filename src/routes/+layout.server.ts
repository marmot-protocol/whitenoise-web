import { splitLocale } from "#lib/i18n/index.js";
import { messagesFor } from "#lib/server/messages.js";
import type { LayoutServerLoad } from "./$types";

// Switching language reloads the page, so in-site navigation never refetches shared text.
export const load: LayoutServerLoad = ({ url, untrack }) => {
    const locale = untrack(() => splitLocale(url.pathname).locale);
    return { locale, common: messagesFor(locale, "common") };
};
