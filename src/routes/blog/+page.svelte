<script lang="ts">
import JsonLd from "#lib/components/JsonLd.svelte";
import BlogImage from "#lib/components/site/BlogImage.svelte";
import PageMeta from "#lib/components/site/PageMeta.svelte";
import TextLink from "#lib/components/system/TextLink.svelte";
import { DEFAULT_LOCALE } from "#lib/i18n/index.js";
import { currentLang, currentLocale, href, t } from "#lib/i18n/page.js";
import { canonicalUrl } from "#lib/seo.js";
import type { PageData } from "./$types";

let { data }: { data: PageData } = $props();
const english = $derived(currentLocale() === DEFAULT_LOCALE ? undefined : "en");

function formatDate(timestamp: number): string {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString(currentLocale() === DEFAULT_LOCALE ? "en-US" : currentLang(), {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    });
}

const blogSchema = $derived.by(() => ({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("name"),
    description: t("schemaDescription"),
    url: canonicalUrl(href("/blog")),
    inLanguage: currentLang(),
    publisher: {
        "@type": "Organization",
        name: "Internet Privacy Foundation",
        url: "https://ipf.dev",
    },
    mainEntity: {
        "@type": "ItemList",
        itemListElement: data.posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: canonicalUrl(href(`/blog/${post.naddr}`)),
            name: post.title,
        })),
    },
}));
</script>

<PageMeta title={t("meta.title")} description={t("meta.description")} path="/blog" />

<JsonLd schema={blogSchema} />

<div class="site-width">
    <h1 class="sr-only">{t("name")}</h1>
    <div class="blog-list">
        {#each data.posts as post}
            <a class="blog-entry" href={href(`/blog/${post.naddr}`)} aria-label={post.title}
                ><article>
                    <!-- Posts are published in English. -->
                    <h2 lang={english}>{post.title}</h2>
                    {#if post.summary}<p lang={english}>{post.summary}</p>{/if}
                    <time
                        datetime={new Date(
                            (post.publishedAt ?? post.createdAt) * 1000,
                        ).toISOString()}>{formatDate(post.publishedAt ?? post.createdAt)}</time
                    >
                </article>
                <BlogImage src={post.image} /></a
            >
        {:else}
            <section class="empty-blog">
                <h2>{t("empty.heading")}</h2>
                <p>{t("empty.text")}</p>
                <TextLink href={href("/build")}>{t("guides.builders.title")}</TextLink>
            </section>
        {/each}
    </div>
</div>
