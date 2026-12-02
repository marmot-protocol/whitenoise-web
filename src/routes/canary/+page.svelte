<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Surface from "#lib/components/system/Surface.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { currentLang, currentLocale, href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();
// Statements and signed events stay in English on every language's page.
const english = $derived(currentLocale() === DEFAULT_LOCALE ? undefined : "en");

function formatDate(timestamp: number): string {
    const lang = currentLocale() === DEFAULT_LOCALE ? "en-US" : currentLang();
    return new Date(timestamp * 1000).toLocaleDateString(lang, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

const pastAttestations = $derived(data.attestations.slice(1));
const latestAttestation = $derived(data.attestations[0] || null);
const latestTimestamp = $derived(
    latestAttestation ? (latestAttestation.publishedAt ?? latestAttestation.createdAt) : null
);

const canarySchema = $derived({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("name"),
    description: t("meta.description"),
    url: canonicalUrl(href("/canary")),
    inLanguage: currentLang(),
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
});
</script>

<PageMeta title={t("meta.title")} description={t("meta.description")} path="/canary" />

<JsonLd schema={canarySchema} />

<div class="site-width">
    <PageIntro title={t("name")} description={t("intro")} />
    <article class="article-body canary-body">
        <Surface class="canary-latest">
            <h2>
                {t("lastReaffirmed", {
                    date: latestTimestamp ? formatDate(latestTimestamp) : t("noAttestation"),
                })}
            </h2>
            {#if latestAttestation}
                <div lang={english}>
                    {#each latestAttestation.content.split(/\n\s*\n/) as paragraph}
                        <p>{paragraph}</p>
                    {/each}
                </div>
            {:else}
                <div lang={english}>
                    {#each data.fallbackStatement as paragraph}<p>{paragraph}</p>{/each}
                </div>
            {/if}
            {#if latestAttestation}
                <TextLink href={latestAttestation.url} external>{t("viewLatest")}</TextLink>
            {/if}
        </Surface>

        <section class="canary-note">
            <p>{t("note")}</p>
        </section>

        <section>
            <h2>{t("past.heading")}</h2>
            {#if pastAttestations.length === 0}
                <p>{t("past.empty")}</p>
            {:else}
                <div class="canary-attestations">
                    {#each pastAttestations as attestation}
                        <article class="canary-attestation">
                            <h3 lang={english}>{attestation.title}</h3>
                            <TextLink
                                href={attestation.url}
                                external
                                ariaLabel={t("past.viewLabel", { title: attestation.title })}
                                >{t("past.view")}</TextLink
                            >
                        </article>
                    {/each}
                </div>
            {/if}
        </section>
    </article>
</div>
