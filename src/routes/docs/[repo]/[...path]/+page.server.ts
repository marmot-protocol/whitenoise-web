import { redirect } from "@sveltejs/kit";
import userPages from "#lib/content/user-documentation.json";
import { docUrl, validDocSource } from "#lib/documentation.js";
import { localizePath, splitLocale } from "#lib/i18n/index.js";
import { messagesFor, pageError } from "#lib/server/messages.js";
import type { EntryGenerator, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params, url }) => {
    const { repo, path } = params;
    const slug = path ? `${repo}/${path}` : repo;
    const { locale, path: pathname } = splitLocale(url.pathname);
    if (userPages.some((page) => (page as { slug: string }).slug === slug)) {
        const { documentationPage } = await import("#lib/server/user-documentation.js");
        return {
            messages: messagesFor(locale, "docs"),
            userDocument: await documentationPage(slug, locale),
        };
    }
    if (!validDocSource(repo, path)) pageError(404, "documentationNotFound");
    if (repo === "marmot" && path === "README.md") {
        const { curatedGuide } = await import("#lib/server/curated-guides.js");
        return {
            messages: messagesFor(locale, "guides"),
            document: await curatedGuide("marmot", locale),
        };
    }
    if (repo === "mdk" && path === "README.md") redirect(307, localizePath("/build#mdk", locale));
    const canonical = docUrl({ repo, path });
    if (canonical !== pathname) redirect(307, localizePath(canonical, locale));
    redirect(307, `https://github.com/marmot-protocol/${repo}/blob/master/${path}`, {
        external: ["https://github.com"],
    });
};

// Publish the bundled guide as static HTML/data, while keeping arbitrary legacy redirects.
export const prerender = "auto";
export const entries: EntryGenerator = () => [
    { repo: "marmot", path: "README.md" },
    ...userPages.map((page) => {
        const [repo, ...parts] = (page as { slug: string }).slug.split("/");
        return { repo, path: parts.join("/") };
    }),
];
