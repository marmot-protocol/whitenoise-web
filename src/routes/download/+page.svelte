<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import Artwork from "#lib/components/site/Artwork.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Action from "#lib/components/system/Action.svelte";
import Grid from "#lib/components/system/Grid.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t, tp } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";

// Store names are product names and stay as written; GitHub Release and Download labels are messages.
// Windows and Linux share the linux guide slugs; each desktop system gets its own card.
const options: {
    key: "iphone" | "android" | "mac" | "linux" | "windows";
    setup: string;
    downloads: {
        label?: string;
        message?: string;
        href: string;
        variant?: "primary" | "secondary";
    }[];
}[] = [
    {
        key: "iphone",
        setup: "/docs/get-started/install/ios",
        downloads: [{ label: "App Store", href: "https://apps.apple.com/app/id6773000993" }],
    },
    {
        key: "android",
        setup: "/docs/get-started/install/android",
        downloads: [
            {
                label: "Zapstore",
                href: "https://zapstore.dev/apps/dev.ipf.whitenoise.android",
            },
            {
                label: "Google Play",
                href: "https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android",
                variant: "secondary",
            },
            {
                message: "stores.githubRelease",
                href: "https://github.com/marmot-protocol/whitenoise-android/releases/latest",
                variant: "secondary",
            },
        ],
    },
    {
        key: "mac",
        setup: "/docs/get-started/install/macos",
        downloads: [
            {
                message: "stores.download",
                href: "https://github.com/marmot-protocol/whitenoise-mac/releases/latest/download/White-Noise-macOS-arm64.dmg",
            },
        ],
    },
    {
        key: "linux",
        setup: "/docs/get-started/install/linux",
        downloads: [
            {
                message: "stores.githubRelease",
                href: "https://github.com/marmot-protocol/whitenoise-linux/releases/latest",
            },
        ],
    },
    {
        key: "windows",
        setup: "/docs/get-started/install/linux#windows",
        downloads: [
            {
                message: "stores.download",
                href: "https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe",
            },
        ],
    },
];
const schema = $derived({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "White Noise",
    applicationCategory: "CommunicationApplication",
    operatingSystem: ["iOS", "Android", "macOS", "Windows", "Linux"],
    description: t("schema.description"),
    url: canonicalUrl(href("/download")),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    downloadUrl: options.flatMap(({ downloads }) => downloads.map(({ href }) => href)),
    isAccessibleForFree: true,
});
</script>

<PageMeta
    title={t("meta.title")}
    description={t("meta.description")}
    path="/download"
/>

<JsonLd {schema} />
<div class="site-width">
    <PageIntro
        title={t("intro.title")}
        description={t("intro.description")}
    />
    <Grid columns={2} class="download-options">
        {#each options as option}
            <section class="download-option">
                <h2>{t(`options.${option.key}.name`)}</h2>
                <Text role="small" tone="muted">{t(`options.${option.key}.requires`)}</Text>
                <div class="download-actions">
                    {#each option.downloads as download}
                        <Action
                            external
                            href={download.href}
                            label={download.message ? t(download.message) : (download.label ?? "")}
                            variant={download.variant}
                            icon="down"
                        />
                    {/each}
                </div>
                <TextLink href={href(option.setup)}>{t("setUp", { platform: t(`options.${option.key}.name`) })}</TextLink>
            </section>
        {/each}
    </Grid>
    <section id="first-message" class="download-help">
        <div>
            <h2>{t("firstMessage.heading")}</h2>
            <p>{#each tp("firstMessage.start") as part}{#if part.slot === "link"}<TextLink href={href("/download")}>{t("firstMessage.downloadLink")}</TextLink>{:else}{part.text}{/if}{/each}</p>
            <!-- App labels are messages so each language can match the app's own wording. -->
            <p>{#each tp("firstMessage.join") as part}{#if part.slot}<strong>{t(`firstMessage.app.${part.slot}`)}</strong>{:else}{part.text}{/if}{/each}</p>
            <div class="download-help-links">
                <TextLink href={href("/docs/get-started/first-message/ios")}>{t("firstMessage.iphone")}</TextLink>
                <TextLink href={href("/docs/get-started/first-message/android")}>{t("firstMessage.android")}</TextLink>
                <TextLink href={href("/docs/get-started/first-message/macos")}>{t("firstMessage.mac")}</TextLink>
                <TextLink href={href("/docs/get-started/first-message/linux")}>{t("firstMessage.desktop")}</TextLink>
                <TextLink href={href("/faq")}>{t("firstMessage.faq")}</TextLink>
            </div>
        </div>
        <Artwork name="smith-chain" />
    </section>
</div>
