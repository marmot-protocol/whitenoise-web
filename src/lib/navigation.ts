import publicStaticPages from "#lib/content/agent-pages.json";
import { type GuideArea, guideInfo, guideMessageKeys } from "#lib/documentation-navigation.js";
import { splitLocale } from "#lib/i18n/index.js";

/** `message` is a key in the common namespace; `href` is the English path. */
type NavigationLink = { message: string; href: string };

export const mainLinks: NavigationLink[] = [
    { message: "navigation.privacyMatters", href: "/privacy-matters" },
    { message: "navigation.contribute", href: "/contribute" },
    { message: "navigation.blog", href: "/blog" },
];
export const moreLinks: NavigationLink[] = [
    ...(Object.keys(guideInfo) as GuideArea[]).map((area) => ({
        message: guideMessageKeys(area).title,
        href: guideInfo[area].path,
    })),
    { message: "navigation.faq", href: "/faq" },
];
export const legalLinks: NavigationLink[] = [
    { message: "navigation.privacyPolicy", href: "/privacy" },
    { message: "navigation.termsOfService", href: "/terms" },
    { message: "navigation.canary", href: "/canary" },
];
export const downloadLink: NavigationLink = { message: "navigation.download", href: "/download" };
export const moreMenuLinks = [...moreLinks, ...legalLinks];
const pageLinks = [...mainLinks, ...moreMenuLinks, downloadLink];

/**
 * Match a destination and its descendants without matching unrelated path prefixes.
 * `pathname` may carry a language prefix; `href` is the English path.
 */
export function isActiveDestination(localizedPathname: string, href: string) {
    const pathname = splitLocale(localizedPathname).path;
    if (
        href === "/docs" &&
        (pathname.startsWith("/docs/mdk/") || pathname.startsWith("/docs/marmot/"))
    )
        return false;
    return (
        pathname === href ||
        pathname.startsWith(`${href}/`) ||
        (href === guideInfo.builders.path && pathname.startsWith("/docs/mdk/")) ||
        (href === guideInfo.marmot.path && pathname.startsWith("/docs/marmot/"))
    );
}

/**
 * The name of the current page for the compact header. `label` turns a message key into
 * text. The internal design system reference is English only.
 */
export function currentPageLabel(localizedPathname: string, label: (message: string) => string) {
    const pathname = splitLocale(localizedPathname).path;
    const message = pageLinks
        .filter((link) => isActiveDestination(pathname, link.href))
        .sort((a, b) => b.href.length - a.href.length)[0]?.message;
    if (message) return label(message);
    if (pathname === "/") return label("navigation.home");
    return pathname === "/design-system" ? "Design system" : "";
}

/** Only self-contained guide pages mount a section navigation. */
export function currentGuideArea(localizedPathname: string): GuideArea | undefined {
    const pathname = splitLocale(localizedPathname).path;
    return (Object.keys(guideInfo) as GuideArea[]).find(
        (area) =>
            guideInfo[area].path === pathname ||
            (area === "documentation" &&
                publicStaticPages.includes(pathname) &&
                pathname.startsWith("/docs/") &&
                !pathname.startsWith("/docs/mdk/") &&
                !pathname.startsWith("/docs/marmot/"))
    );
}
