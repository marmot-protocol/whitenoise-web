import { render } from "svelte/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const page = vi.hoisted(() => ({
    status: 404,
    error: { message: "" } as { message: string; code?: string },
    data: {} as Record<string, unknown>,
}));
vi.mock("$app/state", () => ({ page }));

import { messagesFor } from "#lib/server/messages.js";

import ErrorPage from "./+error.svelte";

describe("error page robots", () => {
    beforeEach(() => {
        page.error = { message: "" };
        page.data = { locale: "en", common: messagesFor("en", "common") };
    });

    it("keeps missing pages out of search", () => {
        page.status = 404;
        expect(render(ErrorPage).head).toContain('<meta name="robots" content="noindex"');
    });

    it("leaves outages retryable instead of excluding the URL", () => {
        page.status = 503;
        const { head } = render(ErrorPage);
        expect(head).toContain("Something went wrong");
        expect(head).not.toContain('name="robots"');
    });

    it("shows coded and framework errors in the page language", () => {
        page.status = 404;
        page.error = { message: "Blog post not found", code: "blogPostNotFound" };
        page.data = {
            locale: "de",
            common: { error: { messages: { blogPostNotFound: "Beitrag nicht gefunden" } } },
        };
        expect(render(ErrorPage).body).toContain("Beitrag nicht gefunden");
        page.error = { message: "Not Found" };
        page.data = {
            locale: "de",
            common: { error: { messages: { notFound: "Nicht gefunden" } } },
        };
        const { body } = render(ErrorPage);
        expect(body).toContain("Nicht gefunden");
        expect(body).toContain('href="/de"');
    });

    it("shows other messages as given", () => {
        page.status = 500;
        page.error = { message: "Upstream failed" };
        expect(render(ErrorPage).body).toContain("Upstream failed");
    });
});
