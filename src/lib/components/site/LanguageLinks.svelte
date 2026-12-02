<script lang="ts">
import { onMount } from "svelte";
import { languageLinks, rememberLocale } from "#lib/i18n/index.js";
import { page } from "$app/state";

// Prerendered links use the path; after hydration, keep the visitor's query and fragment.
let hydrated = $state(false);
onMount(() => {
    hydrated = true;
});

const links = $derived(
    languageLinks(page.url.pathname, hydrated ? page.url.search : "", hydrated ? page.url.hash : "")
);
</script>

{#each links as link (link.code)}<a
        href={link.href}
        hreflang={link.lang}
        lang={link.lang}
        aria-current={link.current ? "true" : undefined}
        data-sveltekit-reload
        onclick={() => rememberLocale(link.code)}>{link.name}</a
    >{/each}
