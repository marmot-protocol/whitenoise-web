// Compares every translated Markdown file with its English source.
// Translations may change prose only: headings, lists, tables, code, links, images and
// HTML markup must keep the same shape, and every URL and code span must stay identical.
// The lock file records the English source hash each translation was made from, so an
// edit to the English text marks the translation stale until it is updated.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const contentRoot = join(root, "src/lib/content");
const i18nRoot = join(contentRoot, "i18n");
const lockPath = join(i18nRoot, "sources.json");

/** English Markdown sources that every locale translates, relative to src/lib/content. */
export const translatedSources = [
    "agents.md",
    "build.md",
    "marmot.md",
    "privacy-policy.md",
    "terms-of-service.md",
    ...listMarkdown(join(contentRoot, "docs")).map((path) => relative(contentRoot, path)),
].sort();

function listMarkdown(directory) {
    return readdirSync(directory).flatMap((name) => {
        const path = join(directory, name);
        if (statSync(path).isDirectory()) return listMarkdown(path);
        return name.endsWith(".md") ? [path] : [];
    });
}

export function hashSource(text) {
    return createHash("sha256").update(text).digest("hex");
}

const fence = /^```[\s\S]*?^```/gm;

/** The parts of a Markdown document that a translation must not change. */
export function markdownShape(text) {
    const fences = text.match(fence) ?? [];
    const prose = text.replace(fence, "");
    const lines = prose.split("\n");
    return {
        headings: lines.filter((line) => /^#{1,6} /.test(line)).map((line) => line.split(" ")[0]),
        sections: [...prose.matchAll(/^## (\d+)\. [^\n]+$/gm)].map((match) => match[1]),
        listItems: lines.filter((line) => /^\s*(?:[-*+]|\d+\.) /.test(line)).length,
        tableRows: lines.filter((line) => /^\s*\|/.test(line)).length,
        fences,
        code: (prose.match(/`[^`\n]+`/g) ?? []).sort(),
        urls: [
            ...[...prose.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]),
            ...[...prose.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]),
        ].sort(),
        tags: (prose.match(/<\/?[a-z][a-z0-9]*/g) ?? []).join(" "),
    };
}

/** Returns human-readable differences between an English source and its translation. */
export function compareShapes(source, translation) {
    const a = markdownShape(source);
    const b = markdownShape(translation);
    const problems = [];
    const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
    if (!same(a.headings, b.headings))
        problems.push(`heading levels ${a.headings} vs ${b.headings}`);
    if (!same(a.sections, b.sections))
        problems.push(`numbered headings ${a.sections} vs ${b.sections}`);
    if (a.listItems !== b.listItems) problems.push(`list items ${a.listItems} vs ${b.listItems}`);
    if (a.tableRows !== b.tableRows) problems.push(`table rows ${a.tableRows} vs ${b.tableRows}`);
    if (!same(a.fences, b.fences)) problems.push("fenced code blocks changed");
    if (!same(a.code, b.code)) {
        const missing = a.code.filter((code) => !b.code.includes(code));
        const extra = b.code.filter((code) => !a.code.includes(code));
        problems.push(
            `code spans changed (missing ${missing.join(" ")}; extra ${extra.join(" ")})`
        );
    }
    if (!same(a.urls, b.urls)) {
        const missing = a.urls.filter((url) => !b.urls.includes(url));
        const extra = b.urls.filter((url) => !a.urls.includes(url));
        problems.push(`links changed (missing ${missing.join(" ")}; extra ${extra.join(" ")})`);
    }
    if (a.tags !== b.tags) problems.push("HTML markup changed");
    return problems;
}

const placeholder = /\{([A-Za-z0-9_.-]+)\}/g;

function placeholders(text) {
    return [...new Set([...text.matchAll(placeholder)].map((match) => match[1]))].sort();
}

function kind(value) {
    if (Array.isArray(value)) return "array";
    return value === null ? "null" : typeof value;
}

/**
 * Compares a translated UI message tree with its English counterpart. Returns `errors`
 * (extra keys, shape or type mismatches, differing placeholders) and `missing` (English
 * key paths the translation lacks or leaves empty; the runtime falls back to English).
 */
export function checkMessages(english, translated) {
    const errors = [];
    const missing = [];
    const walk = (en, tr, path) => {
        const label = path || "(root)";
        if (tr === undefined) {
            collectLeaves(en, path, missing);
            return;
        }
        if (typeof en === "string") {
            if (typeof tr !== "string") {
                errors.push(`${label}: expected a string, found ${kind(tr)}`);
            } else if (!tr.trim()) {
                missing.push(label);
            } else {
                const a = placeholders(en);
                const b = placeholders(tr);
                if (JSON.stringify(a) !== JSON.stringify(b)) {
                    errors.push(
                        `${label}: placeholders {${b.join("} {")}} differ from English {${a.join("} {")}}`
                    );
                }
            }
        } else if (Array.isArray(en)) {
            if (!Array.isArray(tr)) {
                errors.push(`${label}: expected an array, found ${kind(tr)}`);
                return;
            }
            for (let index = tr.length - 1; index >= en.length; index--) {
                errors.push(`${path}[${index}]: extra item not present in English`);
            }
            for (const [index, item] of en.entries()) walk(item, tr[index], `${path}[${index}]`);
        } else if (en !== null && typeof en === "object") {
            if (kind(tr) !== "object") {
                errors.push(`${label}: expected an object, found ${kind(tr)}`);
                return;
            }
            for (const key of Object.keys(tr)) {
                if (!(key in en))
                    errors.push(
                        `${path ? `${path}.` : ""}${key}: extra key not present in English`
                    );
            }
            for (const [key, value] of Object.entries(en)) {
                walk(value, tr[key], path ? `${path}.${key}` : key);
            }
        } else if (kind(tr) !== kind(en)) {
            errors.push(`${label}: expected ${kind(en)}, found ${kind(tr)}`);
        }
    };
    walk(english, translated, "");
    return { errors, missing };
}

function collectLeaves(value, path, out) {
    if (typeof value === "string") out.push(path || "(root)");
    else if (Array.isArray(value))
        for (const [i, item] of value.entries()) collectLeaves(item, `${path}[${i}]`, out);
    else if (value !== null && typeof value === "object") {
        for (const [key, item] of Object.entries(value))
            collectLeaves(item, path ? `${path}.${key}` : key, out);
    }
}

function readJson(path, errors, label) {
    try {
        return JSON.parse(readFileSync(path, "utf8"));
    } catch (error) {
        errors.push(`${label}: invalid JSON (${error.message})`);
        return undefined;
    }
}

function checkMessageFiles(code, lock, write, errors, stale) {
    const enDir = join(root, "src/lib/i18n/messages/en");
    const trDir = join(root, "src/lib/i18n/messages", code);
    const names = existsSync(enDir) ? readdirSync(enDir).filter((n) => n.endsWith(".json")) : [];
    const translated = existsSync(trDir)
        ? readdirSync(trDir).filter((n) => n.endsWith(".json"))
        : [];
    for (const name of translated) {
        if (!names.includes(name))
            errors.push(`messages/${code}/${name}: no English counterpart in messages/en`);
    }
    for (const name of names) {
        const label = `messages/${code}/${name}`;
        if (!translated.includes(name)) {
            errors.push(`${label}: missing translation`);
            continue;
        }
        const englishText = readFileSync(join(enDir, name), "utf8");
        const english = readJson(join(enDir, name), errors, `messages/en/${name}`);
        const tr = readJson(join(trDir, name), errors, label);
        if (english === undefined || tr === undefined) continue;
        const result = checkMessages(english, tr);
        for (const problem of result.errors) errors.push(`${label}: ${problem}`);
        if (result.missing.length) {
            errors.push(`${label}: untranslated keys: ${result.missing.join(", ")}`);
        }
        const key = `messages/${name}`;
        if (write) lock[code][key] = hashSource(englishText);
        else if (lock[code][key] !== hashSource(englishText)) stale.push(`${code}/${key}`);
    }
}

function checkDocumentationCatalog(code, registry, lock, write, errors, stale) {
    const key = "user-documentation.json";
    const path = join(i18nRoot, code, key);
    const label = `${code}/${key}`;
    const data = readJson(path, errors, label);
    if (registry === undefined || data === undefined) return;
    const result = checkMessages(registry, data);
    for (const problem of result.errors) errors.push(`${label}: ${problem}`);
    if (result.missing.length) {
        errors.push(`${label}: untranslated keys: ${result.missing.join(", ")}`);
    }
    for (const slug of Object.keys(registry)) {
        const markdown = join(i18nRoot, code, "docs", `${slug}.md`);
        if (!existsSync(markdown)) continue;
        const title = readFileSync(markdown, "utf8")
            .match(/^# (.+)$/m)?.[1]
            .trim();
        if (typeof data?.[slug]?.title === "string" && data[slug].title !== title) {
            errors.push(`${label}: ${slug} title differs from its Markdown H1`);
        }
    }
    const hash = hashSource(JSON.stringify(registry));
    if (write) lock[code][key] = hash;
    else if (lock[code][key] !== hash) stale.push(label);
}

function main() {
    const { locales } = JSON.parse(readFileSync(join(root, "src/lib/i18n/locales.json"), "utf8"));
    const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")) : {};
    const write = process.argv.includes("--write-lock");
    const only = process.argv.find((arg) => arg.startsWith("--locale="))?.slice(9);
    const errors = [];
    const stale = [];
    const entries = readJson(
        join(contentRoot, "user-documentation.json"),
        errors,
        "user-documentation.json"
    );
    const registry = entries
        ? Object.fromEntries(
              entries.map(({ slug, title, description }) => [slug, { title, description }])
          )
        : undefined;
    if (only && !locales.some(({ code }) => code === only && code !== "en")) {
        errors.push(`Unknown translation locale "${only}"`);
    }
    for (const { code } of locales) {
        if (code === "en" || (only && code !== only)) continue;
        lock[code] ??= {};
        checkMessageFiles(code, lock, write, errors, stale);
        checkDocumentationCatalog(code, registry, lock, write, errors, stale);
        for (const path of translatedSources) {
            const source = readFileSync(join(contentRoot, path), "utf8");
            const translatedPath = join(i18nRoot, code, path);
            if (!existsSync(translatedPath)) {
                errors.push(`${code}/${path}: missing translation`);
                continue;
            }
            for (const problem of compareShapes(source, readFileSync(translatedPath, "utf8"))) {
                errors.push(`${code}/${path}: ${problem}`);
            }
            if (write) lock[code][path] = hashSource(source);
            else if (lock[code][path] !== hashSource(source)) stale.push(`${code}/${path}`);
        }
    }
    if (write && !errors.length) writeFileSync(lockPath, `${JSON.stringify(lock, null, 4)}\n`);
    for (const line of errors) console.error(line);
    if (stale.length) {
        console.error(
            `${stale.length} translations predate their English source; update them, then run with --write-lock:`
        );
        for (const line of stale) console.error(`  ${line}`);
    }
    if (errors.length || stale.length) process.exit(1);
    console.log("Translations match their English sources.");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
