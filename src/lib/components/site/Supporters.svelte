<script lang="ts">
import Surface from "#lib/components/system/Surface.svelte";
import { t } from "#lib/i18n/page.js";
</script>
<Surface class="supporters" label={t("supporters.label")}>
    <p>{t("supporters.heading")}</p>
    <div>
        <img
            src="/images/ipf.svg"
            class="supporter-ipf"
            alt="Internet Privacy Foundation"
            width="56.936"
            height="56"
            loading="lazy"
        /><img
            src="/images/opensats.svg"
            alt="OpenSats"
            width="150"
            height="40"
            loading="lazy"
        /><img
            src="/images/hrf.svg"
            class="supporter-hrf"
            alt="Human Rights Foundation"
            width="150"
            height="40"
            loading="lazy"
        /><img
            src="/images/aos.svg"
            class="supporter-aos"
            alt="And Other Stuff"
            width="150"
            height="40"
            loading="lazy"
        />
    </div>
</Surface>
