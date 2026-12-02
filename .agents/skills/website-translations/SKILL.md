---
name: website-translations
description: Translate or update the White Noise website in its non-English languages - guide and legal Markdown, interface messages, guide titles and localized screenshots. Use when English site text changes, `bun run i18n:check` reports missing or stale translations, or a language is added. Not for English copywriting itself.
---

# Website translations

English is the source. Every other language is a machine translation committed to this repository, reviewed before merge, and checked in CI. Visitors never get runtime translation.

## Where things live

| What | English source | Translation |
| --- | --- | --- |
| Languages | `src/lib/i18n/locales.json` | — |
| Guides, agents/build/marmot pages, legal pages | `src/lib/content/<path>.md` | `src/lib/content/i18n/<locale>/<path>.md` |
| Guide titles and descriptions | `src/lib/content/user-documentation.json` | `src/lib/content/i18n/<locale>/user-documentation.json` (slug -> `{title, description}`) |
| Interface text | `src/lib/i18n/messages/en/<namespace>.json` | `src/lib/i18n/messages/<locale>/<namespace>.json` |
| Screenshots | `static/docs/<platform>/<name>.png` | `static/docs/<platform>/<locale>/<name>.png`, recorded under the capture's `locales` in `documentation-captures.json` |
| Source lock | — | `src/lib/content/i18n/sources.json` |

The site falls back to English if a file, message or screenshot is unavailable. CI requires every Markdown translation, interface message and guide catalog entry, and checks their English source hashes. Screenshots are optional when there is no verified capture for that language. English page URLs are unprefixed. Other languages use `/<locale>/...`.

## When English changes

1. Edit the English file and run `bun run i18n:check`. It lists missing translations, English sources that changed since the lock, and structural mismatches.
2. Update every stale translation so it says what the new English says (translate the changed passages; do not leave English sentences in place).
3. Review the translation as described below, then run `node scripts/check-translations.mjs --write-lock` and commit the translations with the lock.

Never run `--write-lock` for a translation you did not update: the lock records that the translation matches its English source.

## Translate

1. Get the apps' own labels: `node scripts/app-glossary.mjs --locale=<locale>` writes `tmp/glossary/<locale>.tsv` (platform, English, translation) from the app revisions the guides document. Readers follow guides with the app open, so every bold or quoted UI label must match the app's text for the guide's platform exactly, even when the app's wording is awkward or uses another form of address. A label the app does not translate stays in English, optionally followed by a short translation in parentheses on first use in a section.
2. Translate the whole file. Follow the language conventions table below and the language's typography (quotes, spacing before punctuation, number formatting in prose).
3. Keep unchanged: heading count and levels, list items, table rows, fenced code blocks byte for byte, inline code, every link target and `href`/`src` (no language prefix; the site adds it), HTML tags and their order. Translate image `alt` text and captions. `bun run i18n:check` enforces this.
4. Keep `## N. Title` numbering in the privacy policy and terms; the pages build their section anchors from it. Legal pages: translate completely and faithfully in a formal register; the site adds the "English governs" notice.
5. Never translate product, protocol and company names (White Noise, Marmot, Nostr, MLS, MDK, npub/nsec, NIP-xx, Amber, Zapstore, Obtainium, F-Droid, GitHub, Internet Privacy Foundation), commands, file names, email addresses or legal addresses.
6. For each guide, set the title in the language's `user-documentation.json` identical to the translated H1.
7. Interface messages: keep every key and `{placeholder}` of the English file; translate values only. Keep them short enough for the same buttons and menus.

| locale | language | address the reader as |
| --- | --- | --- |
| de | German | du (legal pages: Sie) |
| es | Spanish, neutral international | tú |
| fi | Finnish | sinä or neutral passive |
| fr | French | vous |
| it | Italian | tu |
| pt | Brazilian Portuguese | você |
| ru | Russian | вы (lowercase) |
| tr | Turkish | siz |
| zh | Simplified Chinese | 你 |
| zh-hant | Traditional Chinese, Taiwan usage | 你 |

## Review before merge

Have a second, independent model or a fluent reader review each changed translation against its English source and the glossary. Score each file 0–10 on the worst of: accuracy (nothing added, dropped or softened), app labels, fluency, and terminology consistent with the language's other files. Fix every issue that costs a point and re-review until each file scores at least 9 or stops improving; list anything left below 9 in the PR. Spot-check the rendered page at `/<locale>/...` in `bun run dev`.

## Add a language

Add it to `src/lib/i18n/locales.json` (code, `lang` BCP 47 tag, `ogLocale`, native `name`) and to the language list in `static/locale.js`, map its app resource folders in `scripts/app-glossary.mjs` if they differ from the code, then translate the messages, Markdown and guide titles as above and write the lock. Prerendering, hreflang links, sitemaps and the language menu pick the language up from `locales.json`.

## Screenshots

Read [screenshots.md](screenshots.md) before adding or replacing a localized screenshot.
