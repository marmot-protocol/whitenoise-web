<script lang="ts">
import { onMount } from "svelte";
import { languageLinks, rememberLocale } from "#lib/i18n/index.js";
import { page } from "$app/state";

// Prerendered links use the path; after hydration, keep the visitor's query and fragment.
let hydrated = $state(false);
onMount(() => {
    hydrated = true;
});

const url = $derived(hydrated ? (page.shallow?.url ?? page.url) : page.url);
const links = $derived(
    languageLinks(url.pathname, hydrated ? url.search : "", hydrated ? url.hash : "")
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
