<script lang="ts">
import Text from "#lib/components/system/Text.svelte";
import { DEFAULT_LOCALE, localizePath } from "#lib/i18n/index.js";
import { currentLang, currentLocale, showsEnglish, t } from "#lib/i18n/page.js";

// English pages show no notice. A translated legal text names the English version as the
// one that applies; any page still in English says why. The notice is in the page's
// language even inside English text.
let { translated, legalPath }: { translated: boolean; legalPath?: string } = $props();
</script>

{#if showsEnglish(translated)}
    <Text role="small" tone="muted" lang={currentLang()}>{t("notices.untranslated")}</Text>
{:else if legalPath && currentLocale() !== DEFAULT_LOCALE}
    <Text role="small" tone="muted" lang={currentLang()}>{t("notices.legalTranslation")} <a class="text-link" href={localizePath(legalPath, DEFAULT_LOCALE)} hreflang="en" data-sveltekit-reload>{t("notices.legalTranslationLink")}</a></Text>
{/if}
