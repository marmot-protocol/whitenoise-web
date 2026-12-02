import { error } from "@sveltejs/kit";
import { DEFAULT_LOCALE, LOCALE_CODES } from "#lib/i18n/index.js";
import { localizedDocumentationIndex } from "#lib/server/user-documentation.js";
import type { EntryGenerator, RequestHandler } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () =>
    LOCALE_CODES.filter((locale) => locale !== DEFAULT_LOCALE).map((locale) => ({ locale }));

export const GET: RequestHandler = async ({ params }) => {
    if (!LOCALE_CODES.includes(params.locale) || params.locale === DEFAULT_LOCALE) {
        error(404, "Not found");
    }
    return Response.json(
        { version: 1, pages: await localizedDocumentationIndex(params.locale) },
        { headers: { "Cache-Control": "public, max-age=300", "Access-Control-Allow-Origin": "*" } }
    );
};
