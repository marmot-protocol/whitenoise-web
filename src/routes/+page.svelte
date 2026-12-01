<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import AppDemos from "#lib/components/site/AppDemos.svelte";
import Artwork from "#lib/components/site/Artwork.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Supporters from "#lib/components/site/Supporters.svelte";
import Testimonials from "#lib/components/site/Testimonials.svelte";
import Action from "#lib/components/system/Action.svelte";
import Disclosure from "#lib/components/system/Disclosure.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { faqSchema, homepageFaqs } from "#lib/content/faqs.js";
import { homepageFeatures } from "#lib/content/homepage.js";

const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "White Noise",
    applicationCategory: "CommunicationApplication",
    operatingSystem: ["iOS", "Android"],
    description:
        "A private, open-source messenger for direct messages, groups, and connected agents. End-to-end encrypted conversations. No phone number or email required.",
    url: "https://www.whitenoise.chat/",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};
</script>

<PageMeta
    title="White Noise | Private chat without a phone number"
    site=""
    description="End-to-end encrypted messages, photos and voice messages with one person or a whole group. White Noise is free and open source. No phone number or email required."
    path="/"
/>
<JsonLd {schema} /><JsonLd schema={faqSchema(homepageFaqs)} />
<div class="homepage site-width">
    <section class="home-hero">
        <div class="hero-title">
            <h1>White Noise</h1>
            <p class="hero-tagline">Chat privately. No phone number required.</p>
        </div>
        <div class="hero-action" id="hero-download">
            <Text role="lead">Message one person or start a group chat. No email needed.</Text>
            <Action href="/download" label="Download" icon="down" />
            <TextLink href="/download#first-message">See how to start a chat</TextLink>
            <Text role="small" tone="muted">Free, open source and ad-free.</Text>
        </div>
    </section>
    <Supporters />
    <AppDemos />
    <div class="home-features" id="features">
        {#each homepageFeatures as feature}
            <section class="feature-block illustrated" id={feature.id}>
                <div class="feature-copy">
                    <h2>{#each feature.title as line, index}{#if index > 0}<br />{/if}{line}{/each}</h2>
                    <p>{feature.description}</p>
                    {#if feature.link}<TextLink href={feature.link.href}>{feature.link.label}</TextLink>{/if}
                </div>
                <Artwork normalization="visual-mass" name={feature.artwork} />
            </section>
        {/each}
    </div>
    <Testimonials />
    <section class="faq-section" id="faqs">
        <h2>A few things<br />you might ask.</h2>
        <div>
            <div class="faq-items">
                {#each homepageFaqs as faq}
                    <Disclosure title={faq.question}>
                        <p>{faq.answer}</p>
                        {#if faq.link}<TextLink href={faq.link.href} external={faq.link.external}>{faq.link.label}</TextLink>{/if}
                    </Disclosure>
                {/each}
            </div>
            <TextLink href="/faq">See all questions</TextLink>
        </div>
    </section>
</div>
