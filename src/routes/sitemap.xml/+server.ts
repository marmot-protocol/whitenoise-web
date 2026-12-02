import { error } from "@sveltejs/kit";
import { alternatePaths, DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { fetchBlogPostsCached } from "#lib/server/nostr.js";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async () => {
    const baseUrl = "https://www.whitenoise.chat";

    const staticPages = [
        { path: "/", changefreq: "weekly", priority: "1.0" },
        { path: "/download", changefreq: "monthly", priority: "0.9" },
        { path: "/privacy-matters", changefreq: "yearly", priority: "0.7" },
        { path: "/contribute", changefreq: "monthly", priority: "0.8" },
        { path: "/build", changefreq: "monthly", priority: "0.8" },
        { path: "/terms", changefreq: "yearly", priority: "0.5" },
        { path: "/blog", changefreq: "weekly", priority: "0.8" },
        { path: "/agents", changefreq: "weekly", priority: "0.8" },
        { path: "/faq", changefreq: "monthly", priority: "0.8" },
        { path: "/privacy", changefreq: "yearly", priority: "0.5" },
        { path: "/canary", changefreq: "monthly", priority: "0.5" },
        { path: "/docs/marmot/README.md", changefreq: "weekly", priority: "0.7" },
    ];

    function escapeXml(s: string): string {
        return s
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&apos;");
    }

    // One <url> per language, each listing every language version plus x-default (English).
    function entries(
        path: string,
        meta: { lastmod?: string; changefreq: string; priority: string }
    ): string[] {
        const alternates = alternatePaths(path);
        const links = [
            ...alternates.map(
                (alt) =>
                    `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${escapeXml(baseUrl + alt.path)}"/>`
            ),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(baseUrl + (alternates.find((alt) => alt.locale === DEFAULT_LOCALE)?.path ?? path))}"/>`,
        ].join("\n");
        return alternates.map(
            (alt) => `  <url>
    <loc>${escapeXml(baseUrl + alt.path)}</loc>${meta.lastmod ? `\n    <lastmod>${meta.lastmod}</lastmod>` : ""}
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
${links}
  </url>`
        );
    }

    const blogEntries: string[] = [];
    try {
        const posts = await fetchBlogPostsCached();
        for (const post of posts) {
            if (post.naddr) {
                const lastmod = new Date(post.createdAt * 1000).toISOString().split("T")[0];
                blogEntries.push(
                    ...entries(`/blog/${post.naddr}`, {
                        lastmod,
                        changefreq: "monthly",
                        priority: "0.6",
                    })
                );
            }
        }
    } catch (err) {
        console.error("[sitemap] Error fetching blog posts:", err);
        error(503, "Sitemap is temporarily unavailable");
    }

    const urls = [...staticPages.flatMap((page) => entries(page.path, page)), ...blogEntries];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "max-age=86400",
        },
    });
};

export const prerender = false;
