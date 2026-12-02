import { redirect } from "@sveltejs/kit";
import { agentRuntimes } from "#lib/documentation.js";
import { localizePath, splitLocale } from "#lib/i18n/index.js";
import { pageError } from "#lib/server/messages.js";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = ({ params, url }) => {
    if (!agentRuntimes.some((runtime) => runtime === params.runtime))
        pageError(404, "agentGuideNotFound");
    redirect(307, localizePath(`/agents#${params.runtime}`, splitLocale(url.pathname).locale));
};

export const prerender = false;
