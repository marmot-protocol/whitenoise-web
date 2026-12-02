<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import Artwork from "#lib/components/site/Artwork.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Action from "#lib/components/system/Action.svelte";
import Grid from "#lib/components/system/Grid.svelte";
import Surface from "#lib/components/system/Surface.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";

const ways = [
    { key: "build", href: "/build" },
    {
        key: "community",
        href: "https://signal.group/#CjQKICPlUduq29DjYD_EJQEBwu1EcEMR5QMZqcMlde026LBaEhCGS-kIM7uhNqtwtby57yQ1",
    },
];
const schema = $derived({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("schema.name"),
    description: t("schema.description"),
    url: canonicalUrl(href("/contribute")),
});
</script>

<PageMeta title={t("meta.title")} description={t("meta.description")} path="/contribute" />
<JsonLd {schema} />
<div class="site-width">
    <div class="contribute-hero">
        <PageIntro
            title={t("intro.title")}
            description={t("intro.description")}
        />
        <Artwork name="children-plant" />
    </div>
    <Grid class="contribution-list">
        {#each ways as way}<section>
                <h2>{t(`ways.${way.key}.title`)}</h2>
                <p>{t(`ways.${way.key}.description`)}</p>
                {#if way.href.startsWith("https://")}<TextLink href={way.href} external>{t(`ways.${way.key}.link`)}</TextLink>{:else}<TextLink href={href(way.href)}>{t(`ways.${way.key}.link`)}</TextLink>{/if}
            </section>{/each}
    </Grid>
    <section class="donation-section">
        <Surface class="donation-content" label={t("donate.label")}>
        <header class="donation-intro">
            <Text as="h2" role="section">{t("donate.heading")}</Text>
            <Text role="body" tone="muted">{t("donate.text")}</Text>
        </header>
        <Action href="https://ipf.dev/donate/" label={t("donate.action")} icon="external" external />
        </Surface>
    </section>
</div>
