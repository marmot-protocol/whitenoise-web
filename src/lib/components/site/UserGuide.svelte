<script lang="ts">
import { onMount } from "svelte";
import JsonLd from "#lib/components/JsonLd.svelte";
import GuideNavigation from "#lib/components/site/GuideNavigation.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import TranslationNotice from "#lib/components/site/TranslationNotice.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { guideReturnUrl, withGuideContext } from "#lib/documentation-browsing.js";
import { currentLang, currentLocale, href, showsEnglish, t, tp } from "#lib/i18n/page.js";
import { breadcrumbSchema, guideSchema, guideTitle } from "#lib/seo.js";
import type { documentationPage } from "#lib/server/user-documentation.js";
import { goto } from "$app/navigation";
import { page } from "$app/state";

let { document }: { document: Awaited<ReturnType<typeof documentationPage>> } = $props();
let hydrated = $state(false);
onMount(() => {
    hydrated = true;
});
const returnUrl = $derived(
    guideReturnUrl(
        hydrated ? page.url.searchParams.get("guides") : null,
        document.platform,
        currentLocale()
    )
);
function switchPlatform(target: string) {
    const selected = document.platforms.find((variant) => href(variant.url) === target);
    if (!selected) {
        return;
    }
    const context = new URL(returnUrl, page.url.origin);
    context.searchParams.set("platform", selected.platform);
    context.hash = `guide-${selected.url.slice("/docs/".length).replaceAll("/", "-")}`;
    void goto(withGuideContext(target, context.pathname + context.search + context.hash));
}
const path = $derived(`/docs/${document.slug}`);
const title = $derived(guideTitle(document, t("guide.titleOnPlatform")));
const english = $derived(showsEnglish(document.translated));
</script>

<PageMeta {title} description={document.description} {path} type="article" />
<JsonLd schema={guideSchema({ title, description: document.description, path: href(path), inLanguage: currentLang() })} />
<JsonLd
    schema={breadcrumbSchema([
        { name: t("navigation.home"), path: href("/") },
        { name: t("guides.documentation.title"), path: href("/docs") },
        { name: title, path: href(path) },
    ])}
/>
<div class="site-width docs-layout">
    <div class="docs-main">
        <nav class="docs-guide-tools" aria-label={t("guide.navigation")}>
            <TextLink href={returnUrl}>{t("guide.allGuides")}</TextLink>
            {#if document.platforms.length > 1}
                <select class="docs-platform-select type-ui" aria-label={t("guide.platform")} value={href(`/docs/${document.slug}`)} onchange={(event) => switchPlatform(event.currentTarget.value)}>
                    {#each document.platforms as variant (variant.platform)}<option value={href(variant.url)}>{variant.label}</option>{/each}
                </select>
                <noscript><ul>{#each document.platforms.filter((variant) => variant.platform !== document.platform) as variant (variant.platform)}<li><a href={href(variant.url)}>{t("guide.readFor", { platform: variant.label })}</a></li>{/each}</ul></noscript>
            {/if}
        </nav>
        <PageIntro title={document.title} description={document.description} />
        <TranslationNotice translated={document.translated} />
        <aside class="docs-inline-contents" aria-label={t("guide.contents")}><GuideNavigation area="documentation" compact /></aside>
        <article class="technical-content documentation-body" lang={english ? "en" : undefined}>
            {@html document.html}

        {#if document.platform === "ios"}<p class="type-small" lang={english ? currentLang() : undefined}>{#if document.hasCaptures}{#each tp("guide.iosCaptures") as part}{#if part.slot === "link"}<a href={href("/docs/compatibility#iphone")}>{t("guide.iosCapturesLink")}</a>{:else}{part.text}{/if}{/each}{:else}{t("guide.iosNoCaptures")}{/if}</p>{/if}
        </article>
        {#if document.previous || document.next}<nav class="docs-reading-nav" aria-label={t("guide.continueReading")}>{#if document.previous}<TextLink href={withGuideContext(href(document.previous.url), returnUrl)}>{t("guide.previous", { title: document.previous.title })}</TextLink>{/if}{#if document.next}<TextLink href={withGuideContext(href(document.next.url), returnUrl)}>{t("guide.next", { title: document.next.title })}</TextLink>{/if}</nav>{/if}
    </div>
    <GuideNavigation area="documentation" />
</div>
