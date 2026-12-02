<script lang="ts">
import PageIntro from "#lib/components/site/PageIntro.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import Container from "#lib/components/system/Container.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { href, t } from "#lib/i18n/page.js";
import { page } from "$app/state";

// SvelteKit's own errors and the site's coded errors have translations; any other
// message is shown as given.
const frameworkMessages: Record<string, string> = {
    "Not Found": "notFound",
    "Internal Error": "internalError",
};
const description = $derived.by(() => {
    const code = page.error?.code ?? frameworkMessages[page.error?.message ?? ""];
    if (code) return t(`error.messages.${code}`);
    return page.error?.message || t("error.messages.retry");
});
</script>

<!-- Only missing pages are noindex: a 5xx stays a retryable outage, not an exclusion. -->
<PageMeta
    title={page.status === 404 ? t("error.notFound") : t("error.failed")}
    robots={page.status === 404 ? "noindex" : undefined}
/>
<Container>
    <PageIntro title={page.status === 404 ? t("error.notFoundHeading") : t("error.failedHeading")} {description} />
    <TextLink href={href("/")}>{t("error.backHome")}</TextLink>
</Container>
