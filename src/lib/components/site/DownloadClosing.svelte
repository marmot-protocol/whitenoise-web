<script lang="ts">
import Action from "#lib/components/system/Action.svelte";
import Surface from "#lib/components/system/Surface.svelte";
import { href, t } from "#lib/i18n/page.js";
</script>

<Surface class="download-closing" tone="ink">
    <h2>{#each t("closing.statement").split("\n") as line, index}{#if index}<br />{/if}{line}{/each}</h2>
    <Action href={href("/download")} label={t("closing.download")} icon="down" />
</Surface>
