import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import captures from "../src/lib/content/documentation-captures.json" with { type: "json" };
import localeConfig from "../src/lib/i18n/locales.json" with { type: "json" };
import { publicStaticPages, withMarkdownRouting } from "./markdown-routing.mjs";

// Keep the function outside the checkout so missing dependencies cannot resolve
// from the project's node_modules. Run with require(ESM) disabled, as on Vercel.
const isolatedBundle = await mkdtemp(join(tmpdir(), "whitenoise-vercel-smoke-"));
const originalCwd = process.cwd();
try {
    await cp(
        fileURLToPath(new URL("../.vercel/output/functions/![-]/catchall.func", import.meta.url)),
        isolatedBundle,
        { recursive: true }
    );
    process.chdir(isolatedBundle);
    const { default: handler } = await import(
        pathToFileURL(join(isolatedBundle, ".svelte-kit/vercel-tmp/index.js")).href
    );
    const response = await handler.fetch(
        new Request("https://www.whitenoise.chat/docs/marmot/README.md")
    );
    assert.equal(response.status, 200, "The deployed Markdown route must return HTTP 200");
    const guideHtml = await response.text();
    assert.ok(
        guideHtml.includes('<h2 id="getting-started">Getting started</h2>'),
        "The isolated function must render Markdown with the bundled sanitizer"
    );

    // Privacy is prerendered and served directly from Vercel's static output.
    const html = await readFile(
        new URL("../.vercel/output/static/privacy.html", import.meta.url),
        "utf8"
    );
    assert.ok(
        html.includes("<h1>Privacy Policy</h1>"),
        "The policy must be prerendered in the deployment output"
    );
    assert.ok(html.includes("privacy@ipf.dev"), "The policy must include its contact details");
    // Pages that load many chunks can lose one to a newer deploy while crawlers render older
    // HTML; SvelteKit then replaces the prerendered page with its error page. A single bundle
    // either hydrates the page or leaves the prerendered HTML in place.
    const clientScripts = [...new Set(html.match(/_app\/immutable\/[^"']+\.js/g))];
    assert.equal(clientScripts.length, 1, "Prerendered pages must load one client bundle");
    const clientBundle = await readFile(
        new URL(`../.vercel/output/static/${clientScripts[0]}`, import.meta.url),
        "utf8"
    );
    const [referenceToken] = JSON.parse(
        await readFile(new URL("../src/lib/design-system/tokens.json", import.meta.url), "utf8")
    );
    const referenceHtml = await readFile(
        new URL("../.vercel/output/static/design-system.html", import.meta.url),
        "utf8"
    );
    assert.ok(referenceHtml.includes(referenceToken.note), "The reference must render its catalog");
    assert.ok(
        !clientBundle.includes(referenceToken.note),
        "Reference-only token documentation must stay out of the shared client bundle"
    );

    const outputConfig = JSON.parse(
        await readFile(new URL("../.vercel/output/config.json", import.meta.url), "utf8")
    );
    const filesystem = outputConfig.routes.findIndex((route) => route.handle === "filesystem");
    for (const path of [
        "/docs/index.json",
        "/docs/index.de.json",
        "/docs/index.zh-hant.json",
        "/docs/baseline.json",
        "/docs/captures.json",
    ]) {
        const headerRule = outputConfig.routes
            .slice(0, filesystem)
            .find(
                (rule) =>
                    rule.src &&
                    new RegExp(rule.src).test(path) &&
                    rule.headers?.["Access-Control-Allow-Origin"]
            );
        assert.equal(
            headerRule?.headers["Access-Control-Allow-Origin"],
            "*",
            `${path} needs static CORS headers`
        );
        assert.equal(
            headerRule?.headers["Cache-Control"],
            "public, max-age=300",
            `${path} needs bounded static caching`
        );
    }
    const markdownRoute = outputConfig.routes.findIndex((route) =>
        route.has?.some((condition) => condition.key === "accept")
    );
    assert.ok(
        markdownRoute >= 0 && markdownRoute < filesystem,
        "Markdown negotiation must run before static files"
    );
    const route = outputConfig.routes[markdownRoute];
    assert.equal(route.dest, "/![-]/catchall", "Negotiation must use the existing SSR function");
    for (const path of publicStaticPages) {
        for (const earlier of outputConfig.routes.slice(0, markdownRoute)) {
            if (earlier.src && new RegExp(earlier.src).test(path)) {
                assert.equal(
                    earlier.continue,
                    true,
                    `${path} must reach negotiation before any terminating alias or redirect`
                );
            }
        }
        const firstTerminal = (accept) =>
            outputConfig.routes
                .slice(0, filesystem)
                .find(
                    (rule) =>
                        rule.src &&
                        new RegExp(rule.src).test(path) &&
                        rule.continue !== true &&
                        (!rule.methods || rule.methods.includes("GET")) &&
                        (!rule.has ||
                            rule.has.every(
                                (condition) =>
                                    condition.type === "header" &&
                                    condition.key === "accept" &&
                                    new RegExp(`^(?:${condition.value})$`).test(accept)
                            ))
                );
        assert.equal(
            firstTerminal("text/markdown"),
            route,
            `${path} routes Markdown to the function`
        );
        assert.notEqual(firstTerminal("text/html"), route, `${path} keeps HTML on static routing`);
        assert.ok(new RegExp(route.src).test(path), `${path} must negotiate before CDN serving`);
        const markdown = await handler.fetch(
            new Request(`https://www.whitenoise.chat${path}`, {
                headers: { Accept: "text/markdown" },
            })
        );
        assert.equal(
            markdown.status,
            200,
            `${path} must support Markdown from the deployed bundle`
        );
        assert.equal(markdown.headers.get("Content-Type"), "text/markdown; charset=utf-8");
        assert.match(markdown.headers.get("Vary"), /Accept/i);
        assert.equal(markdown.headers.get("X-Content-Type-Options"), "nosniff");
        const body = await markdown.text();
        assert.ok(body.startsWith("# "), `${path} must retain the page heading`);
        assert.ok(!body.includes("<script"), "Markdown must exclude executable markup");
    }
    assert.ok(
        !new RegExp(route.src).test("/_app/example.js"),
        "Asset requests must stay on the CDN"
    );
    assert.ok(
        !new RegExp(route.src).test("/agents/__data.json"),
        "Client navigation data must not be rewritten"
    );
    const protocolOverride = Object.entries(outputConfig.overrides).find(
        ([, override]) => override.path === "docs/marmot/README.md"
    );
    assert.equal(
        protocolOverride?.[1].contentType,
        "text/html; charset=utf-8",
        "The static legacy .md URL must retain its HTML type"
    );
    for (const { code } of localeConfig.locales.filter(({ code }) => code !== "en")) {
        const override = Object.values(outputConfig.overrides).find(
            ({ path }) => path === `${code}/docs/marmot/README.md`
        );
        assert.equal(
            override?.contentType,
            "text/html; charset=utf-8",
            `/${code}/docs/marmot/README.md must be served as HTML`
        );
    }
    for (const [slug, ids] of [
        ["get-started/install/android", ["welcome", "sign-up"]],
        ["using/groups/android", ["group-review", "group-actions"]],
    ]) {
        const figures = ids.map((id) => {
            const capture = captures.find((candidate) => candidate.id === id);
            assert.ok(capture, `The ${id} capture must be recorded`);
            return capture;
        });
        for (const { code, lang } of localeConfig.locales) {
            const prefix = code === localeConfig.defaultLocale ? "" : `/${code}`;
            const path = `${prefix}/docs/${slug}`;
            const entry = Object.entries(outputConfig.overrides).find(
                ([file, override]) => file.endsWith(".html") && `/${override.path}` === path
            );
            assert.ok(entry, `${path} must appear in the static deployment`);
            const guide = await readFile(
                new URL(`../.vercel/output/static/${entry[0]}`, import.meta.url),
                "utf8"
            );
            assert.ok(guide.includes(`<html lang="${lang}">`), `${path} must set its language`);
            for (const { presentation, locales } of figures) {
                const original = presentation.url;
                const screenshot = locales?.[code]
                    ? original.replace(/\/([^/]+)$/, `/${code}/$1`)
                    : original;
                assert.ok(guide.includes(`src="${screenshot}"`), `${path} must show ${screenshot}`);
                assert.ok(
                    (
                        await readFile(
                            new URL(`../.vercel/output/static${screenshot}`, import.meta.url)
                        )
                    ).length,
                    `${screenshot} must be included in the static deployment`
                );
            }
        }
    }
    const snapshots = JSON.parse(await readFile(join(isolatedBundle, "agent-pages.json"), "utf8"));
    for (const [path, snapshot] of Object.entries(snapshots)) {
        const entry = Object.entries(outputConfig.overrides).find(
            ([file, override]) => file.endsWith(".html") && `/${override.path}` === path
        );
        assert.ok(entry);
        assert.equal(
            snapshot,
            await readFile(
                new URL(`../.vercel/output/static/${entry[0]}`, import.meta.url),
                "utf8"
            ),
            "Markdown input must match the exact static HTML output"
        );
    }
    const preferredHtml = await handler.fetch(
        new Request("https://www.whitenoise.chat/download", {
            headers: { Accept: "text/html, text/markdown;q=0.2" },
        })
    );
    assert.match(preferredHtml.headers.get("Content-Type"), /text\/html/);
    const downloadHtml = await readFile(
        new URL("../.vercel/output/static/download.html", import.meta.url),
        "utf8"
    );
    for (const url of [
        "https://apps.apple.com/app/id6773000993",
        "https://zapstore.dev/apps/dev.ipf.whitenoise.android",
        "https://github.com/marmot-protocol/whitenoise-mac/releases/latest/download/White-Noise-macOS-arm64.dmg",
        "https://github.com/marmot-protocol/whitenoise-linux/releases/latest",
    ]) {
        assert.ok(downloadHtml.includes(url), `Download page must link ${url}`);
    }
    assert.ok(
        downloadHtml.includes("Requires macOS 15+ (Apple Silicon only)."),
        "Download page must note macOS 15+ and Apple Silicon requirements for Mac"
    );
    const excludedMarkdown = await handler.fetch(
        new Request("https://www.whitenoise.chat/download", {
            headers: { Accept: "text/markdown;q=0" },
        })
    );
    assert.match(excludedMarkdown.headers.get("Content-Type"), /text\/html/);
    const head = await handler.fetch(
        new Request("https://www.whitenoise.chat/download", {
            method: "HEAD",
            headers: { Accept: "text/markdown" },
        })
    );
    assert.equal(head.headers.get("Content-Type"), "text/markdown; charset=utf-8");
    assert.equal(await head.text(), "");

    // Browsers send Origin with POST; SvelteKit rejects originless untyped writes as CSRF.
    const sameOrigin = { Origin: "https://www.whitenoise.chat" };
    for (const method of ["GET", "POST"]) {
        const missing = await handler.fetch(
            new Request("https://www.whitenoise.chat/unknown-agent-page", {
                method,
                headers: { Accept: "text/html", ...(method === "POST" ? sameOrigin : {}) },
            })
        );
        assert.equal(missing.status, 404, "Unknown paths must retain their 404 status");
        assert.match(missing.headers.get("Content-Type"), /text\/html/);
        const missingHtml = await missing.text();
        assert.ok(missingHtml.includes("Page not found."), "Unknown paths retain the styled error");
        assert.ok(missingHtml.includes("<main"), "The error keeps the existing page shell");
    }

    const writeAttempt = await handler.fetch(
        new Request("https://www.whitenoise.chat/download", { method: "POST", headers: sameOrigin })
    );
    assert.equal(writeAttempt.status, 405, "Public page snapshots accept reads only");
    const originlessWrite = await handler.fetch(
        new Request("https://www.whitenoise.chat/download", { method: "POST" })
    );
    assert.equal(originlessWrite.status, 403, "Originless untyped writes are rejected as CSRF");

    const shifted = withMarkdownRouting({
        routes: [
            { src: "/download", dest: "/download/" },
            { handle: "filesystem" },
            { src: "/.*", dest: "/![-]/catchall" },
        ],
    });
    const shiftedNegotiation = shifted.routes.findIndex((rule) => rule.has);
    const shiftedAlias = shifted.routes.findIndex((rule) => rule.dest === "/download/");
    assert.ok(
        shiftedNegotiation >= 0 && shiftedNegotiation < shiftedAlias,
        "Negotiation precedes aliases even when the adapter adds no prefix"
    );

    const index = JSON.parse(
        await readFile(
            new URL(
                "../.vercel/output/static/.well-known/agent-skills/index.json",
                import.meta.url
            ),
            "utf8"
        )
    );
    const catalog = JSON.parse(
        await readFile(
            new URL("../.vercel/output/static/.well-known/ai-catalog.json", import.meta.url),
            "utf8"
        )
    );
    assert.deepEqual(
        index.skills.map((entry) => entry.name),
        ["connect-white-noise", "build-with-marmot"]
    );
    const skills = {};
    for (const [position, entry] of index.skills.entries()) {
        const skill = await readFile(
            new URL(
                `../.vercel/output/static/.well-known/agent-skills/${entry.name}/SKILL.md`,
                import.meta.url
            )
        );
        assert.equal(entry.digest, `sha256:${createHash("sha256").update(skill).digest("hex")}`);
        assert.equal(catalog.entries[position].url, entry.url);
        assert.equal(catalog.entries[position].type, "text/markdown");
        skills[entry.name] = skill.toString();
    }
    assert.ok(skills["connect-white-noise"].includes("Ask for my approval before making changes"));
    assert.ok(skills["build-with-marmot"].includes("# Build a two-person chat"));
    assert.throws(
        () => withMarkdownRouting({ routes: [{ handle: "filesystem" }] }),
        /Vercel adapter/
    );
    console.log(
        "Vercel HTML, Markdown negotiation, static privacy and discovery smoke tests passed"
    );
} finally {
    process.chdir(originalCwd);
    await rm(isolatedBundle, { recursive: true, force: true });
}
