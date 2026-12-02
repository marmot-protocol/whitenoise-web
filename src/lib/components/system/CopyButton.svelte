<script lang="ts">
import { onDestroy } from "svelte";
import { copyFeedbackMs } from "#lib/design-system/runtime.js";
import Icon from "./Icon.svelte";

let {
    value,
    label,
    messages,
}: {
    value: string;
    label: string;
    /** Translated button name and status text; English is built from `label` when omitted. */
    messages?: { action: string; copied: string; unavailable: string };
} = $props();
const text = $derived(
    messages ?? {
        action: `Copy ${label.toLowerCase()}`,
        copied: `${label} copied.`,
        unavailable: "Copy is unavailable. Select the text and copy it manually.",
    }
);
let copied = $state(false);
let status = $state("");
let timer: ReturnType<typeof setTimeout> | undefined;
let disposed = false;
onDestroy(() => {
    disposed = true;
    clearTimeout(timer);
});
async function copy() {
    try {
        await navigator.clipboard.writeText(value);
        if (disposed) return;
        copied = true;
        status = text.copied;
        clearTimeout(timer);
        timer = setTimeout(() => {
            copied = false;
            status = "";
        }, copyFeedbackMs);
    } catch {
        clearTimeout(timer);
        copied = false;
        status = text.unavailable;
    }
}
</script>
<button class="icon-button" type="button" aria-label={text.action} onclick={copy} data-copied={copied}><Icon name={copied ? "check" : "copy"} /></button>
<span class="sr-only" role="status">{status}</span>
