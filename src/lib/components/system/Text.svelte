<script lang="ts">
import type { Snippet } from "svelte";
import type { TextRole } from "#lib/design-system/typography.js";

let {
    as = "p",
    role = "body",
    tone = "ink",
    lang,
    children,
}: {
    as?: "h1" | "h2" | "h3" | "p" | "span";
    role?: TextRole;
    tone?: "ink" | "muted" | "inverse";
    /** Marks text in another language than its surroundings. */
    lang?: string;
    children: Snippet;
} = $props();
</script>
<svelte:element this={as} class={`system-text type-${role} tone-${tone}`} {lang}>{@render children()}</svelte:element>
