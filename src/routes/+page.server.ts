import { type FaqMessages, faqGroupsFrom, featuredFaqs } from "#lib/content/faqs.js";
import { splitLocale } from "#lib/i18n/index.js";
import { messagesFor } from "#lib/server/messages.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = ({ url }) => {
    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "home"),
        faqs: featuredFaqs(faqGroupsFrom(messagesFor(locale, "faq") as FaqMessages)),
    };
};
