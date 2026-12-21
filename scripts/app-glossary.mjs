// Builds per-language glossaries of the White Noise apps' own interface strings, so
// translated guides name buttons and screens exactly as each app shows them.
// Strings come from the app revisions the English guides document
// (src/lib/content/documentation-baseline.json). A language that a documented revision
// does not ship yet comes from the app's default branch, where it ships next.
//
// Usage: node scripts/app-glossary.mjs [--locale=de]   (writes tmp/glossary/<locale>.tsv)
// Set GITHUB_TOKEN to avoid the anonymous GitHub API rate limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const baseline = readJson("src/lib/content/documentation-baseline.json");
const { locales } = readJson("src/lib/i18n/locales.json");
const only = process.argv.find((arg) => arg.startsWith("--locale="))?.slice(9);

const owner = "marmot-protocol";
const headers = {
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function github(path) {
    const response = await fetch(`https://api.github.com/repos/${owner}/${path}`, { headers });
    if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`);
    return response.json();
}

async function raw(repo, revision, path) {
    const url = `https://raw.githubusercontent.com/${owner}/${repo}/${revision}/${path}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} for ${url}`);
    return response.text();
}

const trees = new Map();
async function files(repo, revision) {
    const key = `${repo}@${revision}`;
    if (!trees.has(key)) {
        const tree = await github(`${repo}/git/trees/${revision}?recursive=1`);
        trees.set(
            key,
            tree.tree.map((entry) => entry.path)
        );
    }
    return trees.get(key);
}

const defaultBranches = new Map();
async function defaultBranch(repo) {
    if (!defaultBranches.has(repo)) defaultBranches.set(repo, (await github(repo)).default_branch);
    return defaultBranches.get(repo);
}

const unescapeAndroid = (text) =>
    text
        .replace(/<[^>]+>/g, "")
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"')
        .replace(/\\n/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/^"(.*)"$/s, "$1")
        .trim();

/** Android string resources of one `values-*` folder, keyed by resource name. */
async function androidStrings(revision, folder) {
    const paths = (await files("whitenoise-android", revision)).filter((path) =>
        new RegExp(`^app/src/main/res/${folder.replace(/\+/g, "\\+")}/[^/]+\\.xml$`).test(path)
    );
    const strings = {};
    for (const path of paths) {
        const xml = await raw("whitenoise-android", revision, path);
        for (const [, attributes, value] of xml.matchAll(
            /<string\b([^>]*)>([\s\S]*?)<\/string>/g
        )) {
            const name = attributes.match(/name="([^"]+)"/)?.[1];
            if (name && !attributes.includes('translatable="false"'))
                strings[name] = unescapeAndroid(value);
        }
        for (const [, name, body] of xml.matchAll(
            /<plurals name="([^"]+)"[^>]*>([\s\S]*?)<\/plurals>/g
        ))
            for (const [, quantity, value] of body.matchAll(
                /<item quantity="(\w+)">([\s\S]*?)<\/item>/g
            ))
                strings[`${name}#${quantity}`] = unescapeAndroid(value);
    }
    return strings;
}

/** The String Catalog of an Apple app (whitenoise-ios or whitenoise-mac). */
async function appleCatalog(repo, revision) {
    const path = (await files(repo, revision)).find(
        (file) => file.endsWith("Localizable.xcstrings") && !file.includes("InfoPlist")
    );
    return JSON.parse(await raw(repo, revision, path)).strings;
}

/** Translated entries of a gettext catalog: English msgid -> msgstr. */
function parsePo(text) {
    const entries = {};
    const quoted = (lines) =>
        lines
            .map((line) => line.match(/"((?:[^"\\]|\\.)*)"/)?.[1] ?? "")
            .join("")
            .replace(/\\"/g, '"')
            .replace(/\\n/g, " ");
    for (const block of text.split(/\n\s*\n/)) {
        const lines = block.split("\n").filter((line) => !line.startsWith("#"));
        const idStart = lines.findIndex((line) => line.startsWith("msgid "));
        const strStart = lines.findIndex((line) => line.startsWith("msgstr "));
        if (idStart < 0 || strStart < idStart) continue;
        const english = quoted(lines.slice(idStart, strStart));
        const translation = quoted(
            lines.slice(strStart).filter((line, index) => index === 0 || line.startsWith('"'))
        );
        if (english && translation) entries[english] = translation;
    }
    return entries;
}

/** The documented revision when it ships the language, otherwise the default branch. */
async function revisionFor(repo, pinned, hasLanguage) {
    if (await hasLanguage(pinned)) return pinned;
    const branch = await defaultBranch(repo);
    return (await hasLanguage(branch)) ? branch : undefined;
}

const androidFolder = (code) => ({ "zh-hant": "values-b+zh+Hant" })[code] ?? `values-${code}`;
const appleLanguage = (code) => ({ zh: "zh-Hans", "zh-hant": "zh-Hant" })[code] ?? code;

async function glossary(code) {
    const rows = new Set();
    const add = (platform, english, translation) => {
        if (english && translation && english.length <= 120)
            rows.add(
                [platform, english, translation].map((text) => text.replace(/\s+/g, " ")).join("\t")
            );
    };
    const sources = [];

    const androidRevision = await revisionFor(
        "whitenoise-android",
        baseline.android.captureSource,
        async (revision) =>
            (await files("whitenoise-android", revision)).some((path) =>
                path.startsWith(`app/src/main/res/${androidFolder(code)}/`)
            )
    );
    if (androidRevision) {
        const english = await androidStrings(androidRevision, "values");
        const translated = await androidStrings(androidRevision, androidFolder(code));
        for (const [name, value] of Object.entries(translated))
            add("android", english[name], value);
        sources.push(`android@${androidRevision}`);
    }

    for (const [platform, repo, pinned] of [
        ["ios", "whitenoise-ios", baseline.ios.source],
        ["macos", "whitenoise-mac", baseline.macos.source],
    ]) {
        const revision = await revisionFor(repo, pinned, async (candidate) =>
            Object.values(await appleCatalog(repo, candidate)).some(
                (entry) => entry.localizations?.[appleLanguage(code)]
            )
        );
        if (!revision) continue;
        for (const [key, entry] of Object.entries(await appleCatalog(repo, revision))) {
            const value = entry.localizations?.[appleLanguage(code)]?.stringUnit?.value;
            add(platform, entry.localizations?.en?.stringUnit?.value ?? key, value);
        }
        sources.push(`${platform}@${revision}`);
    }

    const poPath = `lang/${code}/LC_MESSAGES/wnl-ui.po`;
    const linuxRevision = await revisionFor(
        "whitenoise-linux",
        baseline.linux.releaseSource,
        async (revision) => (await files("whitenoise-linux", revision)).includes(poPath)
    );
    if (linuxRevision) {
        for (const [english, value] of Object.entries(
            parsePo(await raw("whitenoise-linux", linuxRevision, poPath))
        ))
            add("linux", english, value);
        sources.push(`linux@${linuxRevision}`);
    }

    const sorted = [...rows].sort((a, b) => {
        const [pa, ea] = a.split("\t");
        const [pb, eb] = b.split("\t");
        return ea.toLowerCase().localeCompare(eb.toLowerCase()) || pa.localeCompare(pb);
    });
    const directory = join(root, "tmp/glossary");
    mkdirSync(directory, { recursive: true });
    writeFileSync(
        join(directory, `${code}.tsv`),
        `platform\tenglish\ttranslation\n${sorted.join("\n")}\n`
    );
    console.log(`${code}: ${sorted.length} labels from ${sources.join(", ") || "no app source"}`);
}

for (const { code } of locales) {
    if (code === "en" || (only && code !== only)) continue;
    await glossary(code);
}
