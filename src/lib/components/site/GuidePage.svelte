<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import DocumentationLayout from "#lib/components/site/DocumentationLayout.svelte";
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import CopyButton from "#lib/components/system/CopyButton.svelte";
import Grid from "#lib/components/system/Grid.svelte";
import Icon from "#lib/components/system/Icon.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import type { GuideDocument } from "#lib/content/guide.js";
import { repositoryGroups } from "#lib/documentation.js";
import { type GuideArea, guideInfo, guideMessageKeys } from "#lib/documentation-navigation.js";
import { currentLang, href, showsEnglish, t } from "#lib/i18n/page.js";
import { guideSchema } from "#lib/seo.js";
import TranslationNotice from "./TranslationNotice.svelte";

let {
    area,
    document,
}: {
    area: GuideArea;
    document: GuideDocument;
} = $props();
const info = $derived(guideInfo[area]);
const keys = $derived(guideMessageKeys(area));
const description = $derived(t(keys.description));
// An untranslated guide is English; the site's own labels inside it keep the page language.
const english = $derived(showsEnglish(document.translated));
const pageLang = $derived(english ? currentLang() : undefined);
const furtherGuides: Partial<Record<GuideArea, { href: string; key: string }[]>> = {
    agents: [
        { href: "/docs/agents/access", key: "access" },
        { href: "/docs/agents/routing", key: "routing" },
        { href: "/docs/agents/files", key: "files" },
        { href: "/docs/agents/recovery", key: "recovery" },
        { href: "/docs/agents/stop", key: "stop" },
    ],
    builders: [
        { href: "/docs/build/first-chat", key: "firstChat" },
        { href: "/docs/build/quickstart", key: "quickstart" },
        { href: "/docs/build/state-and-errors", key: "stateAndErrors" },
        { href: "/docs/build/compatibility", key: "compatibility" },
        { href: "/docs/build/contribute", key: "contribute" },
    ],
};
const furtherLinks = $derived(furtherGuides[area] ?? []);
</script>

<PageMeta title={document.title} {description} path={info.path} type="article" />
<JsonLd schema={guideSchema({ title: document.title, description, path: href(info.path), inLanguage: currentLang() })} />

<DocumentationLayout {area}>
    <PageIntro title={document.title} {description} />
    <TranslationNotice translated={document.translated !== false} />
    <article class="technical-content documentation-body" aria-label={t(keys.title)} lang={english ? "en" : undefined}>
        {#if document.sections}
            {#each document.sections as section}
                <section>
                    {@html section.html}
                    {#if section.prompt}
                        <div class="agent-prompt">
                            <div class="agent-prompt-controls">
                                <span class="type-ui" lang={pageLang}>{t("prompt.instruction", { name: section.name })}</span>
                                <CopyButton
                                    value={section.prompt}
                                    label={t("prompt.label", { name: section.name })}
                                    messages={{
                                        action: t("copy.action", { label: t("prompt.label", { name: section.name }) }),
                                        copied: t("copy.copied", { label: t("prompt.label", { name: section.name }) }),
                                        unavailable: t("copy.unavailable"),
                                    }}
                                />
                            </div>
                            <pre class="agent-prompt-text" role="region" aria-label={t("prompt.text", { name: section.name })}><code>{section.prompt}</code></pre>
                        </div>
                    {/if}
                    {@html section.afterHtml}
                </section>
            {/each}
        {:else}
            {@html document.html}
        {/if}
        {#if furtherLinks.length}
            <section id="more-guides" lang={pageLang}>
                <h2>{t("furtherGuides.heading")}</h2>
                <ul>{#each furtherLinks as link}<li><a href={href(link.href)}>{t(`furtherGuides.${area}.${link.key}`)}</a></li>{/each}</ul>
            </section>
        {/if}
    </article>
    {#if area === "builders"}
        <section class="repository-section" aria-labelledby="repositories-heading">
            <h2 id="repositories-heading" class="type-heading">{t("repositories.heading")}</h2>
            <Grid class="repository-groups">
                {#each repositoryGroups as group}
                    <section aria-label={t(`repositories.groups.${group.key}`)}>
                        <Text as="h3" role="title">{t(`repositories.groups.${group.key}`)}</Text>
                        <div class="repository-list">
                            {#each group.repositories as repository}
                                <div>
                                    <TextLink href={repository.href} external><span>{repository.name}</span><Icon name="external" /></TextLink>
                                    <Text role="small" tone="muted">{t(`repositories.descriptions.${repository.key}`)}</Text>
                                </div>
                            {/each}
                        </div>
                    </section>
                {/each}
            </Grid>
        </section>
    {/if}
</DocumentationLayout>
