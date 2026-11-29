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

const ways = [
    {
        title: "Build with us.",
        description:
            "Fix an app bug, improve the Marmot libraries, or build your own app that works with White Noise.",
        label: "For developers",
        href: "/build",
    },
    {
        title: "Join the community.",
        description:
            "Test a release, share feedback, translate the app, or help with design and writing. No coding needed.",
        label: "Join on Signal",
        href: "https://signal.group/#CjQKICPlUduq29DjYD_EJQEBwu1EcEMR5QMZqcMlde026LBaEhCGS-kIM7uhNqtwtby57yQ1",
    },
];
const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Contribute to White Noise",
    description:
        "Help improve White Noise through code, design, testing, translation, or donations.",
    url: "https://www.whitenoise.chat/contribute",
};
</script>

<PageMeta
    title="Contribute and donate"
    description="Help build White Noise. Contribute code, design, translations, feedback, or financial support."
    path="/contribute"
/>
<JsonLd {schema} />
<div class="site-width">
    <div class="contribute-hero">
        <PageIntro
            title="Good things are built together."
            description="White Noise is open source and backed by a nonprofit. Write code, test releases, translate the app or donate."
        />
        <Artwork name="children-plant" />
    </div>
    <Grid class="contribution-list">
        {#each ways as way}<section>
                <h2>{way.title}</h2>
                <p>{way.description}</p>
                <TextLink href={way.href} external={way.href.startsWith("https://")}>{way.label}</TextLink>
            </section>{/each}
    </Grid>
    <section class="donation-section">
        <Surface class="donation-content" label="Support White Noise">
        <header class="donation-intro">
            <Text as="h2" role="section">Support the work.</Text>
            <Text role="body" tone="muted">
                Donations go to the Internet Privacy Foundation, the nonprofit behind White Noise.
                They pay for writing and reviewing code, testing releases, fixing bugs and making
                the app easier to use.
            </Text>
        </header>
        <Action href="https://ipf.dev/donate/" label="Donate" icon="external" external />
        </Surface>
    </section>
</div>
