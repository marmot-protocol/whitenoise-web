<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import Artwork from "#lib/components/site/Artwork.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Supporters from "#lib/components/site/Supporters.svelte";
import Testimonials from "#lib/components/site/Testimonials.svelte";
import Action from "#lib/components/system/Action.svelte";
import Disclosure from "#lib/components/system/Disclosure.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { faqSchema } from "#lib/content/faqs.js";
import { homepageFeatures } from "#lib/content/homepage.js";
import { DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { currentLang, currentLocale, href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";
import type { PageProps } from "./$types";

let { data }: PageProps = $props();

const schema = $derived({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "White Noise",
    applicationCategory: "CommunicationApplication",
    operatingSystem: ["iOS", "Android", "macOS", "Windows", "Linux"],
    description: t("schema.description"),
    url: canonicalUrl(href("/")),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});
</script>

{#snippet lines(text: string)}{#each text.split("\n") as line, index}{#if index > 0}<br />{/if}{line}{/each}{/snippet}
<!-- Keeps each clause on one line where it fits, so wrapping happens after punctuation. -->
{#snippet phrases(text: string)}{#each text.match(/[^,.，、。]+[,.，、。]*/g) ?? [] as phrase}{phrase.startsWith(" ") ? " " : ""}<span class="hero-phrase">{phrase.trim()}</span>{/each}{/snippet}

<PageMeta title={t("meta.title")} site="" description={t("meta.description")} path="/" />
<JsonLd {schema} /><JsonLd schema={faqSchema(data.faqs, currentLocale() === DEFAULT_LOCALE ? undefined : currentLang())} />
<div class="homepage site-width">
    <section class="home-hero">
        <div class="hero-title">
            <h1>White Noise</h1>
            <p class="hero-tagline">{@render phrases(t("hero.tagline"))}</p>
        </div>
        <div class="hero-action" id="hero-download">
            <Text role="lead">{@render phrases(t("hero.lead"))}</Text>
            <Action href={href("/download")} label={t("hero.download")} icon="down" />
            <TextLink href={href("/download#first-message")}>{t("hero.firstChat")}</TextLink>
            <Text role="small" tone="muted">{t("hero.note")}</Text>
        </div>
    </section>
    <Supporters />
    <div class="home-features" id="features">
        {#each homepageFeatures as feature}
            <section class="feature-block illustrated" id={feature.id}>
                <div class="feature-copy">
                    <h2>{@render lines(t(`features.${feature.key}.title`))}</h2>
                    <p>{t(`features.${feature.key}.description`)}</p>
                    {#if feature.href}<TextLink href={href(feature.href)}>{t(`features.${feature.key}.link`)}</TextLink>{/if}
                </div>
                <Artwork normalization="visual-mass" name={feature.artwork} />
            </section>
        {/each}
    </div>
    <Testimonials />
    <section class="faq-section" id="faqs">
        <h2>{@render lines(t("faq.heading"))}</h2>
        <div>
            <div class="faq-items">
                {#each data.faqs as faq}
                    <Disclosure title={faq.question}>
                        <p>{faq.answer}</p>
                        {#if faq.link}<TextLink href={faq.link.external ? faq.link.href : href(faq.link.href)} external={faq.link.external}>{faq.link.label}</TextLink>{/if}
                    </Disclosure>
                {/each}
            </div>
            <TextLink href={href("/faq")}>{t("faq.all")}</TextLink>
        </div>
    </section>
</div>
