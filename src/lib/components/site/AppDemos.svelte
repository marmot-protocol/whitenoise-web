<script lang="ts">
import { tick } from "svelte";
import Action from "#lib/components/system/Action.svelte";
import Disclosure from "#lib/components/system/Disclosure.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t } from "#lib/i18n/page.js";

const clip = "/demos/android-translate.mp4";
let player: HTMLVideoElement;
let started = $state(false);
let failed = $state(false);

async function start(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    started = true;
    await tick();
    player.scrollIntoView({ block: "start" });
    player.focus({ preventScroll: true });
    // Native controls remain usable if scripted playback is blocked.
    await player.play().catch(() => undefined);
}
</script>

<section class="feature-block illustrated" id="app-demos" aria-labelledby="app-demos-heading">
    <div class="feature-copy">
        <h2 id="app-demos-heading">{t("demo.heading")}</h2>
        <p>{t("demo.description")}</p>
        <div class="demo-actions">
            {#if !started}
                <Action href={clip} onclick={start} label={t("demo.play")} variant="secondary" />
            {:else if failed}
                <div role="status">{t("demo.failed")} <TextLink href={clip}>{t("demo.openVideo")}</TextLink></div>
            {/if}
            <TextLink href={href("/docs/settings/android/translation")}>{t("demo.setup")}</TextLink>
        </div>
        <Disclosure title={t("demo.transcriptTitle")}>
            <ol>
                <li>{t("demo.transcript.translate")}</li>
                <li>{t("demo.transcript.reply")}</li>
                <li>{t("demo.transcript.send")}</li>
            </ol>
        </Disclosure>
    </div>
    <div class="demo-media">
        {#if !started || failed}
            <img src="/demos/android-translate.webp" alt="" width="540" height="1200" loading="lazy" decoding="async" />
        {/if}
        <!-- svelte-ignore a11y_media_has_caption (Silent video with an adjacent text alternative.) -->
        <video
            src={started ? clip : undefined}
            poster={started ? "/demos/android-translate.webp" : undefined}
            width="720"
            height="1600"
            preload="none"
            controls
            playsinline
            hidden={!started || failed}
            aria-label={t("demo.videoLabel")}
            bind:this={player}
            onerror={() => { failed = true; }}
        ></video>
    </div>
</section>

<style>
    .demo-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-16);
        margin-block: var(--gap-copy-action) var(--space-16);
    }

    ol {
        list-style: decimal;
        padding-inline-start: var(--space-24);
    }

    .demo-media {
        aspect-ratio: 9 / 20;
        justify-self: center;
        inline-size: 100%;
        max-inline-size: min(var(--size-artwork-mobile), calc((var(--viewport-height) - var(--space-112)) * 0.45));
    }

    img,
    video {
        inline-size: 100%;
        block-size: auto;
    }
</style>
