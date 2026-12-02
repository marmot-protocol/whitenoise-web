import { splitLocale } from "#lib/i18n/index.js";
import { blogMetadata } from "#lib/server/blog-presentation.js";
import { messagesFor, pageError } from "#lib/server/messages.js";
import { fetchBlogPostsCached } from "#lib/server/nostr.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ url }) => {
    const posts = await fetchBlogPostsCached().catch((cause: unknown) => {
        console.error("[content] Content request failed", cause);
        pageError(503, "contentUnavailable");
    });

    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "blog"),
        posts: posts.map(blogMetadata),
    };
};

export const prerender = false;
