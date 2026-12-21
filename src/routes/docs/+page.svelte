<script lang="ts">
import { onMount, tick } from "svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Icon from "#lib/components/system/Icon.svelte";
import Text from "#lib/components/system/Text.svelte";
import { guideFilters, guideIndexUrl, withGuideContext } from "#lib/documentation-browsing.js";
import { DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { currentLang, currentLocale, href, t, tc } from "#lib/i18n/page.js";
import { replaceState } from "$app/navigation";
import { page as currentPage } from "$app/state";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();
let hydrated = $state(false);
onMount(() => {
    hydrated = true;
});
const filters = $derived(
    hydrated
        ? (currentPage.state.guideFilters ?? guideFilters(currentPage.url))
        : { platform: "android", query: "" }
);
const query = $derived(filters.query);
const language = $derived(currentLang());
const searchQuery = $derived(query.trim().toLocaleLowerCase(language));
const platform = $derived(filters.platform);
function setFilters(selected: string, value: string) {
    replaceState(guideIndexUrl(selected, value, undefined, currentLocale()), {
        ...currentPage.state,
        guideFilters: { platform: selected, query: value },
    });
}
$effect(() => {
    void loadSearch(query);
});
let restoredHash = "";
$effect(() => {
    const hash = currentPage.state.guideFilters ? "" : currentPage.url.hash;
    const ready = searchState;
    if (!hash) {
        restoredHash = "";
        return;
    }
    if (hash !== restoredHash && ready !== "loading") {
        void tick().then(() => {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView();
                restoredHash = hash;
            }
        });
    }
});
let searchText = $state<Record<string, string>>({});
let searchState = $state<"idle" | "loading" | "ready" | "error">("idle");
async function loadSearch(value: string) {
    if (
        !value.trim() ||
        searchState === "loading" ||
        searchState === "ready" ||
        searchState === "error"
    )
        return;
    searchState = "loading";
    try {
        // Each language searches its own guide text; English keeps the public index URL.
        const locale = currentLocale();
        const index = locale === DEFAULT_LOCALE ? "/docs/index.json" : `/docs/index.${locale}.json`;
        const response = await fetch(index, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error("Search index unavailable");
        const { pages } = await response.json();
        searchText = Object.fromEntries(
            pages.map((page: { slug: string; searchText: string }) => [page.slug, page.searchText])
        );
        searchState = "ready";
    } catch {
        searchState = "error";
    }
}
const groups = [
    ["get-started", "getStarted"],
    ["using", "using"],
    ["settings", "settings"],
    ["troubleshooting", "troubleshooting"],
    ["agents", "agents"],
    ["build", "build"],
];
const eligible = $derived(
    data.pages.filter(
        (item) => platform === "all" || item.platform === "shared" || item.platform === platform
    )
);
const matches = $derived(
    eligible.filter((item) =>
        `${item.title} ${item.description}`.toLocaleLowerCase(language).includes(searchQuery)
    )
);
const additionalMatches = $derived(
    query.trim() && searchState === "ready"
        ? eligible.filter(
              (item) =>
                  !matches.some((match) => match.slug === item.slug) &&
                  (searchText[item.slug] ?? "").toLocaleLowerCase(language).includes(searchQuery)
          )
        : []
);
const resultCount = $derived(matches.length + additionalMatches.length);
function destination(item: { url: string; slug: string }) {
    return withGuideContext(
        href(item.url),
        guideIndexUrl(platform, query, item.slug, currentLocale())
    );
}
</script>

<PageMeta title={t("meta.title")} description={t("meta.description")} path="/docs" />
<div class="site-width">
    <header class="docs-hub-header"><Text as="h1" role="display">{t("hub.heading")}</Text><select aria-label={t("hub.platform")} class="docs-platform-select type-ui" id="docs-platform" value={platform} onchange={(event) => setFilters(event.currentTarget.value, query)}><option value="all">{t("hub.allPlatforms")}</option><option value="android">Android</option><option value="ios">iOS</option><option value="macos">macOS</option><option value="linux">Linux &amp; Windows</option></select></header>
    <div class="technical-content">
        <form class="docs-hub-search" role="search" onsubmit={(event) => event.preventDefault()}>
            <input aria-label={t("hub.search")} id="docs-search" class="docs-search-input type-small" type="search" value={query} oninput={(event) => setFilters(platform, event.currentTarget.value)} placeholder={t("hub.search")} />
        </form>
        <p class="docs-hub-results type-small">{#if query.trim()}{tc("hub.results", resultCount)}{/if}</p>
        {#if resultCount === 0 && searchState !== "loading"}<p>{t("hub.noResults")}</p>{/if}
        <div class="documentation-body">
        {#each groups as [category, key]}
                <section id={category} aria-labelledby={`${category}-title`} hidden={!!query.trim() && !matches.some((item) => item.category === category)}>
                    <h2 id={`${category}-title`}>{t(`guides.documentation.sections.${key}`)}</h2>
                    {#if matches.some((page) => page.category === category)}
                    <ul class="docs-hub-list">{#each matches.filter((page) => page.category === category) as page (page.slug)}<li id={`guide-${page.slug.replaceAll("/", "-")}`}><a class="docs-hub-row" href={destination(page)}><div><strong class="type-ui">{platform === "all" && page.platform !== "shared" ? t("hub.platformTitle", { title: page.title, platform: page.platformLabel }) : page.title}</strong>{#if category === "get-started"}<p class="type-small">{page.description}</p>{/if}</div><Icon name="right" /></a></li>{/each}</ul>
                    {:else}<p>{t("hub.noSectionResults")}</p>{/if}
                </section>
        {/each}
        {#if additionalMatches.length}<section aria-labelledby="more-results"><h2 id="more-results">{t("hub.moreResults")}</h2><ul class="docs-hub-list">{#each additionalMatches as item (item.slug)}<li id={`guide-${item.slug.replaceAll("/", "-")}`}><a class="docs-hub-row" href={destination(item)}><strong class="type-ui">{platform === "all" && item.platform !== "shared" ? t("hub.platformTitle", { title: item.title, platform: item.platformLabel }) : item.title}</strong><Icon name="right" /></a></li>{/each}</ul></section>{/if}
        <p class="docs-hub-results type-small" role="status" aria-live="polite">{#if query.trim()}{#if searchState === "loading"}{t("hub.searchLoading")}{/if}{#if searchState === "ready"}{t("hub.searchReady")}{/if}{#if searchState === "error"}{t("hub.searchError")}{/if}{/if}</p>
        {#if searchState === "error" && query.trim()}<button type="button" class="wn-button secondary" onclick={() => { searchState = "idle"; loadSearch(query); }}>{t("hub.searchRetry")}</button>{/if}
        <p><a href={href("/docs/compatibility")}>{t("hub.compatibility")}</a></p>
        </div>
    </div>
</div>
