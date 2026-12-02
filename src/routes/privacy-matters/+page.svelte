<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t, tm } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";

const sections = ["room", "encryption", "choice", "practice"];
const schema = $derived({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t("schema.headline"),
    description: t("schema.description"),
    url: canonicalUrl(href("/privacy-matters")),
    author: { "@type": "Organization", name: "White Noise" },
});
</script>

<PageMeta
    title={t("meta.title")}
    description={t("meta.description")}
    path="/privacy-matters"
    type="article"
/>
<JsonLd {schema} />
<div class="site-width">
    <PageIntro
        title={t("intro.title")}
        description={t("intro.description")}
    />
    <div class="privacy-essay">
        <article class="article-body">
            {#each sections as id}
                <section {id}>
                    <h2>{t(`sections.${id}.heading`)}</h2>
                    {#each tm<string[]>(`sections.${id}.paragraphs`) as paragraph}<p>{paragraph}</p>{/each}
                </section>
            {/each}
        </article>
        <section class="privacy-resources" aria-labelledby="privacy-policy-link">
            <h2 id="privacy-policy-link">
                <TextLink href={href("/privacy")}><Text as="span" role="heading">{t("policy.link")}</Text></TextLink>
            </h2>
            <Text tone="muted">{t("policy.description")}</Text>
        </section>
    </div>
</div>
