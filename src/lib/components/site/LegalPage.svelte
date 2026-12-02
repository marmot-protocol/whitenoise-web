<script lang="ts">
import TranslationNotice from "#lib/components/site/TranslationNotice.svelte";
import { currentLang, showsEnglish, t } from "#lib/i18n/page.js";

let {
    introductionHtml,
    sectionsHtml,
    sections,
    translated,
    path,
}: {
    introductionHtml: string;
    sectionsHtml: string;
    sections: { id: string; title: string }[];
    translated: boolean;
    /** The English path of the policy, linked from translated versions. */
    path: string;
} = $props();
</script>

<div class="site-width">
    <article class="legal-policy article-body" lang={showsEnglish(translated) ? "en" : undefined}>
        <TranslationNotice {translated} legalPath={path} />
        {@html introductionHtml}
        <nav class="legal-contents" aria-label={t("contents.label")} lang={showsEnglish(translated) ? currentLang() : undefined}>
            <p class="type-title">{t("contents.heading")}</p>
            <ul>
                {#each sections as section (section.id)}
                    <li><a href={`#${section.id}`}>{section.title}</a></li>
                {/each}
            </ul>
        </nav>
        {@html sectionsHtml}
    </article>
</div>
