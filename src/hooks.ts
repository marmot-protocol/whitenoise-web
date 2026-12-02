import type { Reroute } from "@sveltejs/kit/hooks";
import { isLocalizablePath, splitLocale } from "#lib/i18n/index.js";

/** `/de/docs` renders the `/docs` route; the page reads its language from the URL. */
export const reroute: Reroute = ({ url }) => {
    const { pathname } = url;
    return isLocalizablePath(pathname) ? splitLocale(pathname).path : pathname;
};
