<script lang="ts">
import { onMount, tick } from "svelte";
import GuideNavigation from "#lib/components/site/GuideNavigation.svelte";
import LanguageLinks from "#lib/components/site/LanguageLinks.svelte";
import ThemeToggle from "#lib/components/site/ThemeToggle.svelte";
import Icon from "#lib/components/system/Icon.svelte";
import { breakpoints } from "#lib/design-system/runtime.js";
import { isLocalizablePath, localeInfo } from "#lib/i18n/index.js";
import { currentLocale, href, t } from "#lib/i18n/page.js";
import {
    currentGuideArea,
    currentPageLabel,
    downloadLink,
    isActiveDestination,
    legalLinks,
    mainLinks,
    moreLinks,
    moreMenuLinks,
} from "#lib/navigation.js";
import { afterNavigate } from "$app/navigation";
import { page } from "$app/state";

let open = $state(false);
let moreOpen = $state(false);
let mobileMoreOpen = $state(false);
let languageOpen = $state(false);
let mobileLanguageOpen = $state(false);
let mobileMoreMenu: HTMLDetailsElement;
let mobileMoreSummary: HTMLElement;
let languageMenu = $state<HTMLDetailsElement>();
let languageSummary = $state<HTMLElement>();
let mobileLanguageMenu = $state<HTMLDetailsElement>();
let mobileLanguageSummary = $state<HTMLElement>();
let menuButton: HTMLButtonElement;
let moreMenu: HTMLDetailsElement;
let moreSummary: HTMLElement;
let headerElement: HTMLElement;
let headerInner: HTMLDivElement;
// Set when the desktop navigation does not fit, which longer translated labels can cause.
let compact = $state(false);
const active = (href: string) => isActiveDestination(page.url.pathname, href);
const activeMoreLink = $derived(moreMenuLinks.find((link) => active(link.href)));
const pageLabel = $derived(currentPageLabel(page.url.pathname, (key) => t(key)));
const moreLabel = $derived(
    activeMoreLink ? t("header.moreActive", { page: t(activeMoreLink.message) }) : t("header.more")
);
const language = $derived(localeInfo(currentLocale()));
const languageLabel = $derived(t("language.menu", { language: language.name }));
const showLanguageMenu = $derived(isLocalizablePath(page.url.pathname));
const guideArea = $derived(currentGuideArea(page.url.pathname));

function closeMenu() {
    mobileMoreOpen = false;
    mobileLanguageOpen = false;
    open = false;
    moreOpen = false;
    languageOpen = false;
}
afterNavigate(() => {
    closeMenu();
    void tick().then(fitHeader);
});
function escapeMenu(event: KeyboardEvent) {
    if (event.key === "Escape" && mobileMoreOpen) {
        mobileMoreOpen = false;
        mobileMoreSummary?.focus();
        return;
    }
    if (event.key === "Escape" && mobileLanguageOpen) {
        mobileLanguageOpen = false;
        mobileLanguageSummary?.focus();
        return;
    }
    if (event.key === "Escape" && moreOpen) {
        moreOpen = false;
        moreSummary?.focus();
    }
    if (event.key === "Escape" && languageOpen) {
        languageOpen = false;
        languageSummary?.focus();
    }
    if (event.key === "Escape" && open) {
        closeMenu();
        menuButton?.focus();
    }
}
function outsideMenu(event: MouseEvent | FocusEvent) {
    const path = event.composedPath();
    if (moreOpen && !path.includes(moreMenu)) moreOpen = false;
    if (mobileMoreOpen && !path.includes(mobileMoreMenu)) mobileMoreOpen = false;
    if (languageOpen && languageMenu && !path.includes(languageMenu)) languageOpen = false;
    if (mobileLanguageOpen && mobileLanguageMenu && !path.includes(mobileLanguageMenu))
        mobileLanguageOpen = false;
    if (open && !path.includes(headerElement)) closeMenu();
}
function fitHeader() {
    if (!headerElement || !headerInner) return;
    if (window.innerWidth <= breakpoints.tablet) {
        compact = false;
        return;
    }
    // Measure the desktop layout within one frame, so the reader never sees it switch.
    headerElement.removeAttribute("data-compact");
    const overflows = headerInner.scrollWidth > headerInner.clientWidth;
    if (compact) headerElement.setAttribute("data-compact", "");
    compact = overflows;
}
onMount(() => {
    fitHeader();
    // Measure again when styles or web fonts settle and when the header width changes.
    const observer = new ResizeObserver(fitHeader);
    observer.observe(headerInner);
    document.fonts?.ready.then(fitHeader);
    return () => observer.disconnect();
});
function resized() {
    fitHeader();
    if (window.innerWidth > breakpoints.tablet && !compact) closeMenu();
}
</script>

<svelte:window onkeydown={escapeMenu} onclick={outsideMenu} onfocusin={outsideMenu} onresize={resized} />
<header class="site-header" data-compact={compact || undefined} bind:this={headerElement}>
    <div class="header-inner site-width" bind:this={headerInner}>
        <div class="header-logo-slot">
            <a class="header-logo" href={href("/")} aria-label={t("header.home")}>
                <img src="/images/logomark.svg" alt="" width="48" height="37" />
            </a>
        </div>
        <nav class="desktop-nav" aria-label={t("header.mainNavigation")}>
            {#each mainLinks as link}
                <a
                    href={href(link.href)}
                    aria-current={active(link.href) ? "page" : undefined}
                    >{t(link.message)}</a
                >
            {/each}
            <details class="nav-more" bind:this={moreMenu} bind:open={moreOpen}>
                <summary bind:this={moreSummary} class="type-ui" aria-current={activeMoreLink ? "true" : undefined}>{moreLabel}<Icon name="chevron" /></summary>
                <div class="nav-more-links">
                    {#each moreLinks as link}<a href={href(link.href)} aria-current={active(link.href) ? "page" : undefined}>{t(link.message)}</a>{/each}
                    <hr class="nav-divider" />
                    {#each legalLinks as link}<a href={href(link.href)} aria-current={active(link.href) ? "page" : undefined}>{t(link.message)}</a>{/each}
                </div>
            </details>
            <a href={href(downloadLink.href)} aria-current={active(downloadLink.href) ? "page" : undefined}>{t(downloadLink.message)}</a>
        </nav>
        <div class="header-actions">
        {#if showLanguageMenu}
        <nav class="desktop-nav" aria-label={t("language.navigation")}>
            <details class="nav-more" bind:this={languageMenu} bind:open={languageOpen}>
                <summary bind:this={languageSummary} class="type-ui" aria-label={languageLabel}><span lang={language.lang}>{language.name}</span><Icon name="chevron" /></summary>
                <div class="nav-more-links"><LanguageLinks /></div>
            </details>
        </nav>
        {/if}
        <ThemeToggle />
        <span class="compact-page-name type-ui">{pageLabel}</span>
        <button
            bind:this={menuButton}
            class="menu-toggle"
            aria-label={open ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onclick={() => open ? closeMenu() : (open = true)}
        >
            {#if open}<Icon name="close" />{:else}<Icon name="menu" />{/if}
        </button>
        </div>
    <nav
        id="mobile-navigation"
        class="mobile-nav nav-more-links"
        hidden={!open}
        aria-label={t("header.mobileNavigation")}
    >
        <a href={href("/")} aria-current={href("/") === page.url.pathname ? "page" : undefined}>{t("navigation.home")}</a>
        {#each mainLinks as link}
            <a href={href(link.href)} aria-current={active(link.href) ? "page" : undefined}>{t(link.message)}</a>
        {/each}
        <details class="nav-more mobile-more" bind:this={mobileMoreMenu} bind:open={mobileMoreOpen}>
            <summary bind:this={mobileMoreSummary} class="type-ui" aria-current={activeMoreLink ? "true" : undefined}>
                <span>{moreLabel}</span><Icon name="chevron" />
            </summary>
            <div class="mobile-more-links">
                {#each moreLinks as link}<a href={href(link.href)} aria-current={active(link.href) ? "page" : undefined}>{t(link.message)}</a>{/each}
                <hr class="nav-divider" />
                {#each legalLinks as link}<a href={href(link.href)} aria-current={active(link.href) ? "page" : undefined}>{t(link.message)}</a>{/each}
            </div>
        </details>
        <a href={href(downloadLink.href)} aria-current={active(downloadLink.href) ? "page" : undefined}>{t(downloadLink.message)}</a>
        {#if showLanguageMenu}
        <details class="nav-more mobile-more" bind:this={mobileLanguageMenu} bind:open={mobileLanguageOpen}>
            <summary bind:this={mobileLanguageSummary} class="type-ui" aria-label={languageLabel}>
                <span lang={language.lang}>{language.name}</span><Icon name="chevron" />
            </summary>
            <div class="mobile-more-links"><LanguageLinks /></div>
        </details>
        {/if}
        <hr class="nav-divider" />
        <ThemeToggle />
    </nav>
    </div>
    {#if guideArea && guideArea !== "documentation"}<GuideNavigation area={guideArea} compact onopen={closeMenu} />{/if}
</header>
