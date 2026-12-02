import { localizeHtmlLinks, splitLocale } from "#lib/i18n/index.js";
import { BLOG_PUBKEY, decodeNaddr, KIND_LONG_FORM } from "#lib/nostr.js";
import { renderBlogHtml } from "#lib/server/blog-markdown.js";
import { blogMetadata, formatBlogPresentation } from "#lib/server/blog-presentation.js";
import { messagesFor, pageError } from "#lib/server/messages.js";
import { fetchBlogPostCached } from "#lib/server/nostr.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params, url }) => {
    const { naddr } = params;

    // Malformed or foreign addresses name no post on this site; a 404 lets crawlers drop them.
    const decoded = decodeNaddr(naddr);

    if (!decoded) {
        pageError(404, "blogPostNotFound");
    }

    // Verify it's for the right pubkey and kind
    if (decoded.pubkey !== BLOG_PUBKEY) {
        pageError(404, "blogPostNotFound");
    }

    if (decoded.kind !== KIND_LONG_FORM) {
        pageError(404, "blogPostNotFound");
    }

    const post = await fetchBlogPostCached(decoded.dTag).catch((cause: unknown) => {
        console.error("[content] Content request failed", cause);
        pageError(503, "contentUnavailable");
    });

    if (!post) {
        pageError(404, "blogPostNotFound");
    }

    const { locale } = splitLocale(url.pathname);
    return {
        messages: messagesFor(locale, "blog"),
        post: blogMetadata(post),
        // The post stays in its published language; its links to this site keep the visitor's.
        safeHtml: localizeHtmlLinks(
            formatBlogPresentation(post.dTag, renderBlogHtml(post.content)),
            locale
        ),
    };
};

export const prerender = false;
