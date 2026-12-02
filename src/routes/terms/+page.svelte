<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import LegalPage from "#lib/components/site/LegalPage.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import { currentLang, href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();

const termsSchema = $derived({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("terms.title"),
    description: t("terms.description"),
    url: canonicalUrl(href("/terms")),
    inLanguage: currentLang(),
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
});
</script>

<PageMeta title={t("terms.title")} description={t("terms.description")} path="/terms" />

<JsonLd schema={termsSchema} />

<LegalPage {...data} path="/terms" />
