<script lang="ts">
import { onDestroy } from "svelte";

let {
    poster,
    alt,
    video = $bindable(),
    oncomplete,
    onfailure,
}: {
    poster: string;
    alt: string;
    video?: HTMLVideoElement;
    oncomplete: () => void;
    onfailure: () => void;
} = $props();

let hasFrame = $state(false);
let firstFrame: number | undefined;

function cancelFirstFrame() {
    if (firstFrame === undefined) return;
    video?.cancelVideoFrameCallback(firstFrame);
    firstFrame = undefined;
}

function revealVideo() {
    if (!video || hasFrame || firstFrame !== undefined) return;
    if (!video.requestVideoFrameCallback) {
        hasFrame = true;
        return;
    }
    firstFrame = video.requestVideoFrameCallback(() => {
        firstFrame = undefined;
        hasFrame = true;
    });
}

function playbackFailed() {
    cancelFirstFrame();
    hasFrame = false;
    onfailure();
}

onDestroy(cancelFirstFrame);
</script>

<span class="demo-preview">
    <img src={poster} {alt} width="684" height="456" loading="lazy" decoding="async" />
    <video
        bind:this={video}
        aria-hidden="true"
        class:hasFrame
        width="684"
        height="456"
        muted
        playsinline
        preload="none"
        onplaying={revealVideo}
        onended={oncomplete}
        onerror={playbackFailed}
    ></video>
</span>

<style>
    .demo-preview {
        position: relative;
        display: block;
    }

    .demo-preview img {
        inline-size: 100%;
    }

    .demo-preview video {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        visibility: hidden;
    }

    .demo-preview video.hasFrame {
        visibility: visible;
    }
</style>
