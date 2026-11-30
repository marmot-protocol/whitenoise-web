<script lang="ts">
import "@fontsource-variable/manrope";
import manropeLatin from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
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

const { children } = $props();
const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "White Noise",
    url: "https://www.whitenoise.chat",
    description:
        "A private, open-source messenger. End-to-end encrypted conversations without a phone number or email.",
    inLanguage: "en",
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
};
</script>

<JsonLd schema={websiteSchema} />
<div class="wn-site">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabindex="-1">
        {@render children()}
        <Container><DownloadClosing /></Container>
    </main>
    <Footer />
</div>

<svelte:head>
    <link rel="preload" href={manropeLatin} as="font" type="font/woff2" crossorigin="anonymous" />
    <link rel="agent-skills" href="/.well-known/agent-skills/index.json" />
    <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
</svelte:head>
