<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import LegalPage from "#lib/components/site/LegalPage.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import { currentLang, href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();

const privacySchema = $derived({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("privacy.title"),
    description: t("privacy.description"),
    url: canonicalUrl(href("/privacy")),
    inLanguage: currentLang(),
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
});
</script>

<PageMeta title={t("privacy.title")} description={t("privacy.description")} path="/privacy" />

<JsonLd schema={privacySchema} />

<LegalPage {...data} path="/privacy" />
