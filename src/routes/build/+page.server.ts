import { splitLocale } from "#lib/i18n/index.js";
import { curatedGuide } from "#lib/server/curated-guides.js";
import { messagesFor } from "#lib/server/messages.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url }) => {
    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "guides"),
        document: await curatedGuide("builders", locale),
    };
};
