import { splitLocale } from "#lib/i18n/index.js";
import { messagesFor } from "#lib/server/messages.js";
import { documentationIndex } from "#lib/server/user-documentation.js";
import type { PageServerLoad } from "./$types";

export const prerender = true;
export const load: PageServerLoad = ({ url }) => {
    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "docs"),
        pages: documentationIndex(locale).map(
            ({ slug, title, description, category, platform, platformLabel, url }) => ({
                slug,
                title,
                description,
                category,
                platform,
                platformLabel,
                url,
            })
        ),
    };
};
