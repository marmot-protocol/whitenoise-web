// Runs in the head before page content paints. On a visit that starts on an English page,
// open the same page in the visitor's language: an explicit choice from the language menu
// first, otherwise the first browser language the site supports. Links followed inside the
// site and localized URLs shared by others keep the language they name. No cookies are set.
(() => {
    const locales = ["de", "es", "fi", "fr", "it", "pt", "ru", "tr", "zh", "zh-hant"];
    const { pathname, search, hash } = location;
    if (locales.includes(pathname.split("/")[1])) return;
    // Files have one English URL; the Marmot guide keeps an old .md URL but is a page.
    if (
        pathname !== "/docs/marmot/README.md" &&
        (pathname === "/design-system" ||
            /^\/(?:_app|\.well-known|docs\/(?:mdk|marmot))\//.test(pathname) ||
            /\.[a-z0-9]+$/i.test(pathname))
    )
        return;
    try {
        if (document.referrer && new URL(document.referrer).origin === location.origin) return;
    } catch {
        // An unreadable referrer counts as an outside visit.
    }
    let wanted = null;
    try {
        wanted = localStorage.getItem("wn-locale");
    } catch {
        // Storage may be unavailable; browser languages still work.
    }
    if (!wanted) {
        for (const language of navigator.languages ?? [navigator.language]) {
            // Prefer the Chinese script subtag, then use the region when no script is named.
            const [base, ...subtags] = String(language).toLowerCase().split("-");
            let code = base;
            if (base === "zh") {
                const script = subtags.find((subtag) => subtag === "hans" || subtag === "hant");
                const traditional = script
                    ? script === "hant"
                    : subtags.some((subtag) => ["tw", "hk", "mo"].includes(subtag));
                code = traditional ? "zh-hant" : "zh";
            }
            if (code === "en" || locales.includes(code)) {
                wanted = code;
                break;
            }
        }
    }
    if (!wanted || !locales.includes(wanted)) return;
    location.replace(`/${wanted}${pathname === "/" ? "" : pathname}${search}${hash}`);
})();
