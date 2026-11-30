<script lang="ts">
import {
    type ArtworkName,
    type ArtworkNormalization,
    artworkBalance,
    artworkCompactOffset,
    artworkSourceSize,
    artworkViewBox,
} from "#lib/design-system/artwork.js";

let {
    name = "smith-chain",
    normalization = "bounds",
}: { name?: ArtworkName; normalization?: ArtworkNormalization } = $props();
const [left, top, width, height] = $derived(artworkViewBox(name, normalization));
const sourceSize = $derived(artworkSourceSize(name));
const widthRatio = $derived(sourceSize[0] / width);
const source = $derived(`/images/artwork/${name}`);
const sizes = $derived(`auto, ${artworkBalance.width * widthRatio}rem`);
</script>

<figure class="artwork" class:artwork--balanced={normalization === "visual-mass"} aria-hidden="true">
    <div class="artwork-frame" style:--artwork-compact-offset={`${artworkCompactOffset(name) * 100}%`}>
        <picture>
            <source
                type="image/avif"
                srcset={`${source}-512.avif 512w, ${source}-1024.avif 1024w, ${source}.avif ${sourceSize[0]}w`}
                {sizes}
            />
            <img
                src={`${source}-1024.webp`}
                srcset={`${source}-512.webp 512w, ${source}-1024.webp 1024w, ${source}.webp ${sourceSize[0]}w`}
                {sizes}
                alt=""
                loading="lazy"
                decoding="async"
                width={sourceSize[0]}
                height={sourceSize[1]}
                style:left={`${(-left / width) * 100}%`}
                style:top={`${(-top / height) * 100}%`}
                style:width={`${widthRatio * 100}%`}
                style:height={`${(sourceSize[1] / height) * 100}%`}
            />
        </picture>
    </div>
</figure>
