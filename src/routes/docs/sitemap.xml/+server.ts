import { alternatePaths, DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { documentationIndex } from "#lib/server/user-documentation.js";

export const prerender = true;

const baseUrl = "https://www.whitenoise.chat";

export function GET() {
    const paths = ["/docs", ...documentationIndex().map((page) => page.url)];
    // One <url> per language, each listing every language version plus x-default (English).
    const urls = paths.flatMap((path) => {
        const alternates = alternatePaths(path);
        const english = alternates.find((alt) => alt.locale === DEFAULT_LOCALE)?.path ?? path;
        const links = [
            ...alternates.map(
                (alt) =>
                    `<xhtml:link rel="alternate" hreflang="${alt.lang}" href="${baseUrl}${alt.path}"/>`
            ),
            `<xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${english}"/>`,
        ].join("");
        return alternates.map((alt) => `<url><loc>${baseUrl}${alt.path}</loc>${links}</url>`);
    });
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`,
        { headers: { "Content-Type": "application/xml" } }
    );
}
