import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { decodeNaddrMock, fetchBlogPostCachedMock, renderBlogHtmlMock } = vi.hoisted(() => ({
    decodeNaddrMock: vi.fn(),
    fetchBlogPostCachedMock: vi.fn(),
    renderBlogHtmlMock: vi.fn(),
}));

vi.mock("#lib/nostr.js", () => ({
    BLOG_PUBKEY: "expected-pubkey",
    KIND_LONG_FORM: 30023,
    decodeNaddr: decodeNaddrMock,
}));

vi.mock("#lib/server/nostr.js", () => ({ fetchBlogPostCached: fetchBlogPostCachedMock }));

vi.mock("#lib/server/blog-markdown.js", () => ({
    renderBlogHtml: renderBlogHtmlMock,
}));

import { load } from "./+page.server";

function createLoadEvent(naddr = "naddr1test"): Parameters<typeof load>[0] {
    return {
        params: { naddr },
        url: new URL(`https://www.whitenoise.chat/blog/${naddr}`),
    } as Parameters<typeof load>[0];
}

describe("blog post page load", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.resetAllMocks();
    });

    it("treats invalid naddr values as missing pages", async () => {
        decodeNaddrMock.mockReturnValue(null);

        await expect(load(createLoadEvent())).rejects.toMatchObject({
            status: 404,
        });
    });

    it("rejects posts for a different pubkey", async () => {
        decodeNaddrMock.mockReturnValue({
            dTag: "post",
            kind: 30023,
            pubkey: "someone-else",
        });

        await expect(load(createLoadEvent())).rejects.toMatchObject({
            status: 404,
        });
    });

    it("treats the wrong event kind as a missing page", async () => {
        decodeNaddrMock.mockReturnValue({
            dTag: "post",
            kind: 1,
            pubkey: "expected-pubkey",
        });

        await expect(load(createLoadEvent())).rejects.toMatchObject({
            status: 404,
        });
    });

    it("rejects missing posts after validation", async () => {
        decodeNaddrMock.mockReturnValue({
            dTag: "post",
            kind: 30023,
            pubkey: "expected-pubkey",
        });
        fetchBlogPostCachedMock.mockResolvedValue(null);

        await expect(load(createLoadEvent())).rejects.toMatchObject({
            status: 404,
        });
        expect(fetchBlogPostCachedMock).toHaveBeenCalledWith("post");
    });

    it("reports a relay outage as retryable instead of not found", async () => {
        decodeNaddrMock.mockReturnValue({ dTag: "post", kind: 30023, pubkey: "expected-pubkey" });
        fetchBlogPostCachedMock.mockRejectedValue(new Error("offline"));
        const log = vi.spyOn(console, "error").mockImplementation(() => {});
        await expect(load(createLoadEvent())).rejects.toMatchObject({ status: 503 });
        log.mockRestore();
    });

    it("returns the post and sanitized html for valid requests", async () => {
        const post = {
            content: "# Hello",
            createdAt: 1_700_000_000,
            dTag: "post",
            id: "1",
            image: null,
            naddr: "naddr1test",
            pubkey: "expected-pubkey",
            publishedAt: null,
            summary: null,
            tags: [],
            title: "Hello",
        };

        decodeNaddrMock.mockReturnValue({
            dTag: "post",
            kind: 30023,
            pubkey: "expected-pubkey",
        });
        fetchBlogPostCachedMock.mockResolvedValue(post);
        renderBlogHtmlMock.mockReturnValue("<h1>Hello</h1>");

        await expect(load(createLoadEvent())).resolves.toEqual({
            post: {
                title: post.title,
                summary: post.summary,
                image: post.image,
                naddr: post.naddr,
                publishedAt: post.publishedAt,
                createdAt: post.createdAt,
            },
            safeHtml: "<h1>Hello</h1>",
            messages: expect.objectContaining({ name: "White Noise Blog" }),
        });
        expect(renderBlogHtmlMock).toHaveBeenCalledWith("# Hello");
    });
});
