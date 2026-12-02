<script lang="ts">
import "@fontsource-variable/manrope";
import "../app.css";
import "#lib/design-system/tokens.css";
import "#lib/design-system/primitives.css";
import "../site.css";
import "#lib/design-system/typography.css";
import JsonLd from "#lib/components/JsonLd.svelte";
import DownloadClosing from "#lib/components/site/DownloadClosing.svelte";
import Footer from "#lib/components/site/Footer.svelte";
import Header from "#lib/components/site/Header.svelte";
import Container from "#lib/components/system/Container.svelte";
import { currentLang, t } from "#lib/i18n/page.js";

const { children } = $props();
const websiteSchema = $derived({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "White Noise",
    url: "https://www.whitenoise.chat",
    description: t("schema.websiteDescription"),
    inLanguage: currentLang(),
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
});
</script>

<JsonLd schema={websiteSchema} />
<div class="wn-site">
    <a class="skip-link" href="#main-content">{t("skipLink")}</a>
    <Header />
    <main id="main-content" tabindex="-1">
        {@render children()}
        <Container><DownloadClosing /></Container>
    </main>
    <Footer />
</div>

<svelte:head>
    <link rel="agent-skills" href="/.well-known/agent-skills/index.json" />
    <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
</svelte:head>
