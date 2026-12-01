<script lang="ts">
import { onMount, tick, untrack } from "svelte";
import DemoPreview from "#lib/components/site/DemoPreview.svelte";
import Disclosure from "#lib/components/system/Disclosure.svelte";
import Icon from "#lib/components/system/Icon.svelte";
import Text from "#lib/components/system/Text.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";

type Demo = {
    id: string;
    title: string;
    description: string;
    name: string;
    alt: string;
    width: number;
    height: number;
    steps: string[];
    guide?: { href: string; label: string };
};

const demos: Demo[] = [
    {
        id: "link-a-device",
        title: "Link a new device",
        description: "Match seven emojis to link White Noise on Android and Linux.",
        name: "android-linux-device-link",
        alt: "The Linux app displays all seven verification emojis.",
        width: 1440,
        height: 810,
        steps: [
            "Sign in on Android with your Nostr private key. The recording hides the key field.",
            "In Chats on this device, choose Link this device. Your Linux app receives the request.",
            "Compare all seven emojis in order, then confirm on Android and approve on Linux.",
            "Wait for both apps to confirm that the new device is linked.",
        ],
    },
    {
        id: "translate-a-message",
        title: "Translate a message",
        description: "Read a Spanish message in English. Reply in Spanish.",
        name: "android-translate",
        alt: "A White Noise chat shows an incoming Spanish message on Android.",
        width: 720,
        height: 1600,
        steps: [
            "Long-press Elena’s Spanish message and tap Translate. It reads “See you at seven at the west gate?”",
            "Type “I have the tickets.” Close the keyboard, open the attachment menu and tap Translate.",
            "Check the Spanish preview, “Tengo las entradas.” Tap Send to put the Spanish reply in the chat.",
        ],
        guide: { href: "/docs/settings/android/translation", label: "Set up Offline Translator" },
    },
    {
        id: "vote-in-chat",
        title: "Vote in a group chat",
        description: "Pick a night and see the tally update in the conversation.",
        name: "android-vote",
        alt: "A White Noise poll asks which night works and lists Thursday, Friday and Saturday.",
        width: 720,
        height: 1600,
        steps: [
            "Open the Lunch Club chat and find the poll “Which night works?”",
            "Tap Friday. A checkmark appears on your choice.",
            "The tally shows one vote for Friday, with a View votes link beneath the results.",
        ],
    },
    {
        id: "switch-devices",
        title: "Continue on another device",
        description: "Start on Android. Keep chatting on Linux.",
        name: "android-linux-sync",
        alt: "The same conversation is open in the Android and Linux apps.",
        width: 1440,
        height: 810,
        steps: [
            "Open the same White Noise conversation on your linked Android phone and Linux computer.",
            "Send “See you there.” from Android. The message arrives on Linux.",
            "Send “I have the tickets.” from Linux. It appears in that conversation on Android.",
        ],
    },
];

const asset = (demo: Demo, suffix: string) => `/demos/${demo.name}${suffix}`;
const autoplayThreshold = 0.25;
let dialog: HTMLDialogElement;
let player: HTMLVideoElement;
let gallery: HTMLDivElement;
let launcher: HTMLAnchorElement | undefined;
let current = $state<Demo>(demos[0]);
let failed = $state(false);
let fullPlayback = $state(false);
let previewsAvailable = $state(false);
let tabVisible = $state(false);
let reducedMotion = $state(false);
let playPreviews = $state<boolean | undefined>(undefined);
const previewsOn = $derived(playPreviews ?? !reducedMotion);
const previews = $state<(HTMLVideoElement | undefined)[]>([]);
const visibility = $state<(number | null)[]>(demos.map(() => null));
const unavailable = $state(demos.map(() => false));
let active = $state<number | undefined>(undefined);
const canPausePreviews = $derived(previewsOn || active !== undefined);
let requested = $state(false);
let cursor = 0;
let attempt = 0;

onMount(() => {
    if (!("IntersectionObserver" in window)) return;
    const stages = Array.from(gallery.querySelectorAll(".film-preview"));
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                const index = stages.indexOf(entry.target);
                visibility[index] = entry.isIntersecting ? entry.intersectionRatio : null;
            }
        },
        { threshold: [0, autoplayThreshold] }
    );
    for (const stage of stages) observer.observe(stage);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
        reducedMotion = motion.matches;
    };
    const updateVisibility = () => {
        tabVisible = !document.hidden;
    };
    updateMotion();
    updateVisibility();
    previewsAvailable = true;
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
        stopPreview();
        observer.disconnect();
        motion.removeEventListener("change", updateMotion);
        document.removeEventListener("visibilitychange", updateVisibility);
    };
});

function stopPreview() {
    if (active === undefined) return;
    attempt++;
    previews[active]?.pause();
    active = undefined;
    requested = false;
}

function finishPreview(index: number, error = false) {
    if (index !== active) return;
    if (error) unavailable[index] = true;
    cursor = (index + 1) % demos.length;
    stopPreview();
}

function nextVisiblePreview(from: number) {
    for (let offset = 0; offset < demos.length; offset++) {
        const index = (from + offset) % demos.length;
        if ((visibility[index] ?? 0) >= autoplayThreshold && !unavailable[index] && previews[index])
            return index;
    }
}

function preloadNextPreview(index: number) {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
    if (!previewsOn || !tabVisible || connection?.saveData) return;
    const next = nextVisiblePreview(index + 1);
    if (next === undefined || next === index) return;
    const preview = previews[next];
    if (!preview || preview.hasAttribute("src")) return;
    preview.preload = "auto";
    preview.src = asset(demos[next], "-preview.mp4");
}

function startPreview(index: number, byUser = false) {
    const preview = previews[index];
    if (!preview) return;
    stopPreview();
    active = index;
    requested = byUser;
    if (byUser) unavailable[index] = false;
    if (!preview.hasAttribute("src")) preview.src = asset(demos[index], "-preview.mp4");
    else if (preview.error) preview.load();
    preview.currentTime = 0;
    const token = ++attempt;
    void preview.play().then(
        () => {
            if (token === attempt) preloadNextPreview(index);
        },
        () => {
            if (token === attempt) finishPreview(index, true);
        }
    );
}

$effect(() => {
    const playing = active;
    const automatic = previewsOn;
    if (!previewsAvailable || !tabVisible || fullPlayback) {
        if (playing !== undefined) cursor = playing;
        untrack(stopPreview);
        return;
    }
    if (playing !== undefined) {
        const ratio = visibility[playing];
        if (requested ? ratio !== null : automatic && (ratio ?? 0) >= autoplayThreshold) return;
        cursor = playing;
        untrack(stopPreview);
    }
    if (!automatic) return;
    const next = nextVisiblePreview(cursor);
    if (next !== undefined) untrack(() => startPreview(next));
});

function togglePreviews() {
    if (!canPausePreviews) {
        playPreviews = true;
        return;
    }
    if (active !== undefined) cursor = active;
    stopPreview();
    if (previewsOn) playPreviews = false;
}

async function watch(event: MouseEvent, demo: Demo) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !dialog.showModal)
        return;
    event.preventDefault();
    if (fullPlayback) return;
    launcher = event.currentTarget as HTMLAnchorElement;
    current = demo;
    failed = false;
    fullPlayback = true;
    if (active !== undefined) cursor = active;
    stopPreview();
    await tick();
    dialog.querySelector("details")?.removeAttribute("open");
    dialog.showModal();
    dialog.scrollTop = 0;
    player.poster = asset(demo, ".webp");
    player.src = asset(demo, ".mp4");
    void player.play().catch(() => undefined);
}

function close() {
    player.pause();
    player.removeAttribute("src");
    player.removeAttribute("poster");
    player.load();
    fullPlayback = false;
    launcher?.focus({ preventScroll: true });
}
</script>

{#snippet transcript(demo: Demo)}
    <ol>
        {#each demo.steps as step}
            <li>{step}</li>
        {/each}
    </ol>
    {#if demo.guide}<TextLink href={demo.guide.href}>{demo.guide.label}</TextLink>{/if}
{/snippet}

<section class="feature-block demo-section" aria-labelledby="app-demos-heading" id="app-demos">
    <div class="section-heading">
        <h2 id="app-demos-heading">See White Noise in action.</h2>
        {#if previewsAvailable}
            <button type="button" class="preview-toggle" onclick={togglePreviews}>
                {canPausePreviews ? "Pause previews" : "Play previews"}
            </button>
        {/if}
    </div>

    <div class="demo-program" bind:this={gallery}>
        {#each demos as demo, index (demo.id)}
            <article class="demo-entry" id={demo.id}>
                <div class="film-line">
                    <Text as="h3" role="title">{demo.title}</Text>
                    <a class="film-action" href={asset(demo, ".mp4")} onclick={(event) => watch(event, demo)}
                        aria-label={`Watch demo: ${demo.title}`} aria-haspopup="dialog">Watch <Icon name="right" /></a>
                </div>
                <div class="film-preview">
                    <DemoPreview poster={asset(demo, "-preview.webp")} alt={demo.alt}
                        bind:video={previews[index]}
                        oncomplete={() => { if (previews[index]?.ended) finishPreview(index); }}
                        onfailure={() => { if (previews[index]?.error) finishPreview(index, true); }} />
                    {#if previewsAvailable}
                        <button type="button" class="preview-hit-area" aria-label={`Play preview: ${demo.title}`}
                            onclick={() => startPreview(index, true)}></button>
                    {:else}
                        <a class="preview-hit-area" href={asset(demo, ".mp4")} aria-label={`Open demo: ${demo.title}`}></a>
                    {/if}
                </div>
                <p class="film-description"><Text as="span" role="small" tone="muted">{demo.description}</Text></p>
                <details class="film-transcript">
                    <summary aria-label={`Transcript: ${demo.title}`}>Transcript <Icon name="chevron" /></summary>
                    {@render transcript(demo)}
                </details>
            </article>
        {/each}
    </div>

    <dialog bind:this={dialog} onclose={close} aria-labelledby="demo-dialog-heading">
        <div class="dialog-heading">
            <Text as="h2" role="heading"><span id="demo-dialog-heading">{current.title}</span></Text>
            <button type="button" class="icon-button dialog-close" aria-label="Close demo" onclick={() => dialog.close()}>
                <Icon name="close" />
            </button>
        </div>
        <!-- svelte-ignore a11y_media_has_caption (Silent video with an adjacent text alternative.) -->
        <video
            aria-label={current.title}
            bind:this={player}
            width={current.width}
            height={current.height}
            preload="none"
            controls
            playsinline
            onerror={() => { failed = dialog.open; }}
        ></video>
        <p role="status">{failed ? "Playback failed. You can open the original video below." : ""}</p>
        <TextLink href={asset(current, ".mp4")}>Open original video</TextLink>
        <Disclosure title="Read the demo transcript">
            {@render transcript(current)}
        </Disclosure>
    </dialog>
</section>

<style>
    .demo-section {
        padding-block-start: 0;
    }

    .section-heading {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        column-gap: var(--space-24);
    }

    .preview-toggle,
    .film-transcript summary {
        display: inline-flex;
        align-items: center;
        gap: var(--space-8);
        min-block-size: var(--size-disclosure-min);
        cursor: pointer;
        text-decoration: underline;
        text-underline-offset: var(--space-4);
        text-decoration-thickness: var(--stroke-hairline);
    }

    .film-transcript summary::-webkit-details-marker {
        display: none;
    }

    .film-transcript[open] summary :global(svg) {
        transform: var(--disclosure-open-transform);
    }

    .demo-program {
        display: grid;
        grid-template-columns: var(--grid-equal-pair);
        column-gap: var(--gap-columns);
        row-gap: var(--space-32);
        margin-block-start: var(--gap-copy-action);
    }

    .film-preview {
        position: relative;
        margin-block-start: var(--space-16);
    }

    .preview-hit-area {
        position: absolute;
        inset: 0;
        cursor: pointer;
    }

    .film-line {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--space-12);
    }

    .film-action {
        display: inline-flex;
        align-items: center;
        gap: var(--space-8);
        min-block-size: var(--size-disclosure-min);
        text-underline-offset: var(--space-4);
    }

    .film-action:hover {
        text-decoration: underline;
    }

    .film-description {
        margin-block-start: var(--space-16);
    }

    ol {
        list-style: decimal;
        padding-inline-start: var(--space-24);
    }

    dialog {
        margin: auto;
        padding: var(--space-16) var(--space-24);
        inline-size: min(var(--size-reading), calc(100% - var(--space-24)));
        max-block-size: calc(var(--viewport-height) - var(--space-24));
        color: var(--color-ink);
        background: var(--color-paper);
        border: var(--stroke-hairline) solid var(--color-rule);
        overflow: auto;
    }

    dialog::backdrop {
        background: var(--color-inverse-surface);
    }

    .dialog-heading {
        display: flex;
        gap: var(--space-16);
        align-items: center;
        justify-content: space-between;
        margin-block-end: var(--space-16);
    }

    .dialog-close {
        flex: none;
    }

    dialog video {
        display: block;
        margin-inline: auto;
        inline-size: auto;
        max-inline-size: 100%;
        block-size: auto;
        max-block-size: calc(var(--viewport-height) - var(--space-144));
        background: var(--color-inverse-surface);
    }

    @media (max-width: 900px) {
        .demo-program {
            grid-template-columns: var(--grid-single);
        }

        .demo-entry {
            max-inline-size: var(--size-reading);
        }
    }
</style>
