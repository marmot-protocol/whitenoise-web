<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import Artwork from "#lib/components/site/Artwork.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Action from "#lib/components/system/Action.svelte";
import CopyButton from "#lib/components/system/CopyButton.svelte";
import Grid from "#lib/components/system/Grid.svelte";
import Icon from "#lib/components/system/Icon.svelte";
import Surface from "#lib/components/system/Surface.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";

const supportKey = "npub1zymqqmvktw8lkr5dp6zzw5xk3fkdqcynj4l3f080k3amy28ses6setzznv";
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
        <section>
            <h2>{t("ways.build.title")}</h2>
            <p>{t("ways.build.description")}</p>
            <TextLink href={href("/build")}>{t("ways.build.link")}</TextLink>
            <a class="contribution-detail" href="https://github.com/marmot-protocol" target="_blank" rel="noopener noreferrer"><code translate="no">github.com/marmot-protocol</code><Icon name="external" /></a>
        </section>
        <section>
            <h2>{t("ways.community.title")}</h2>
            <p>{t("ways.community.description")}</p>
            <TextLink href={`marmot://profile/${supportKey}`}>{t("ways.community.link")}</TextLink>
            <div class="contribution-detail">
                <code translate="no" title={supportKey}>{supportKey.slice(0, 10)}…{supportKey.slice(-7)}</code>
                <CopyButton
                    value={supportKey}
                    label={t("ways.community.key")}
                    messages={{
                        action: t("copy.action", { label: t("ways.community.key") }),
                        copied: t("copy.copied", { label: t("ways.community.key") }),
                        unavailable: t("copy.unavailable"),
                    }}
                />
            </div>
        </section>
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
