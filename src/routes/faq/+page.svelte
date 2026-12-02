<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Disclosure from "#lib/components/system/Disclosure.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { type FaqMessages, faqGroupsFrom, faqSchema } from "#lib/content/faqs.js";
import { DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { currentLang, currentLocale, href, t, tm } from "#lib/i18n/page.js";

const faqGroups = $derived(faqGroupsFrom({ groups: tm<FaqMessages["groups"]>("groups") }));
</script>

<PageMeta
    title={t("meta.title")}
    description={t("meta.description")}
    path="/faq"
/>
<JsonLd
    schema={faqSchema(
        faqGroups.flatMap((group) => group.items),
        currentLocale() === DEFAULT_LOCALE ? undefined : currentLang()
    )}
/>
<div class="site-width faq-page">
    <PageIntro title={t("intro.title")} description={t("intro.description")} />
    <div class="faq-groups">
        {#each faqGroups as group}
            <section class="faq-group" id={`faq-${group.id}`} aria-labelledby={`faq-heading-${group.id}`}>
                <div id={`faq-heading-${group.id}`}><Text as="h2" role="heading">{group.title}</Text></div>
                <div class="faq-items">
                    {#each group.items as faq}
                        <Disclosure title={faq.question}>
                            <p>{faq.answer}</p>
                            {#if faq.link}<TextLink href={faq.link.external ? faq.link.href : href(faq.link.href)} external={faq.link.external}>{faq.link.label}</TextLink>{/if}
                        </Disclosure>
                    {/each}
                </div>
            </section>
        {/each}
    </div>
</div>
