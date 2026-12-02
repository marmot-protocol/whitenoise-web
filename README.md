# White Noise website

Marketing and documentation site for White Noise, built with SvelteKit.

Agent-readable responses, discovery formats, deployment checks and the applicability of service-specific recommendations are documented in [Agent access](docs/agent-access.md).

## Development

Use Node 22 (22.18 or newer) and Bun 1.4.2, matching CI and the Vercel runtime.

```bash
bun install --frozen-lockfile
bun run dev
```

Dependency installs are guarded against freshly published compromises. `bunfig.toml` makes Bun skip package versions published within the last three days whenever it resolves a new version; locked versions still install. To take an urgent security fix sooner, review the release and run that one install or update with `--minimum-release-age=0`. `trustedDependencies` is empty, so no dependency install script runs; trust a package only after reviewing its script. CI and Vercel install with `--frozen-lockfile`. CI pins GitHub Actions to full commit SHAs with version comments and checks out without persisted credentials. Dependabot opens weekly pull requests for Bun packages and GitHub Actions after a seven-day cooldown, grouping minor and patch updates; major package updates arrive separately, except `@types/node`, which stays on the Node 22 runtime's major version.

Development and production preview servers listen on the local network for phone testing. Open the Network URL printed by Vite on a phone connected to the same Wi-Fi. Keep the server running during review and use the default scripts rather than overriding the host with `127.0.0.1`.

## Quality checks

```bash
bun run i18n:check
bun run test
bun run lint:write
bun run format
bun run check
bun run build
```


## Site structure and maintenance

- Navigation destinations and active-page rules live in `src/lib/navigation.ts`, with guide paths and sections in `src/lib/documentation-navigation.ts`. The header and closing Download section live in `src/lib/components/site` and are rendered once by the root layout. Shared UI primitives live in `src/lib/components/system`.
- Appearance follows the device by default, with a persistent light/dark icon toggle in the top navigation. The small `static/theme.js` bootstrap applies saved choices before page paint; the design-system catalog owns both palettes.
- `src/lib/design-system/README.md` documents the active tokens, typography and component contracts. `/design-system` is the noindex reference, omitted from navigation and the sitemap. Run `bun run tokens:generate` after editing a catalog and include its generated CSS and runtime constants with the source.
- Homepage features live in `src/lib/content/homepage.ts`; FAQ pages, structured data and text exports share `src/lib/content/faqs.ts`. The short Agents, Build and Marmot guides use local Markdown in `src/lib/content`; full upstream documentation remains on GitHub. Legacy documentation URLs retain their redirects.
- English pages keep their existing URLs. Translated pages use language prefixes, and the language menu saves the reader's choice without cookies. Follow the [website translation skill](.agents/skills/website-translations/SKILL.md) when editing English copy, guide catalogs or screenshots. CI checks the translations against their English sources.
- Blog posts and canary attestations come from Nostr. Keep their loaders, sanitization, cache behavior and signed data intact. The privacy policy source is `src/lib/content/privacy-policy.md`.
- Generated exports and temporary browser evidence belong in ignored `output/` or `tmp/` directories. They are not production assets. Superseded design explorations and screenshots remain recoverable from Git history.
- The site uses the Vercel adapter. `bun run ci` runs the release checks locally; publishing still requires explicit authorization.

## Production behavior

Marketing pages, the FAQ, and the Agents, Build and Marmot guides are pre-rendered. The shared docs route uses an explicit Marmot README entry with `prerender = "auto"`; other documentation URLs remain server redirects and do not initialize the guide renderer. The legacy `.md` page URL serves HTML by default through file-specific Build Output MIME metadata, and serves Markdown when explicitly requested; the preview middleware maps it to the generated `.html` file because SvelteKit preview otherwise infers Markdown MIME from the URL. Blog content, canary attestations and the sitemap also use server routes. No relay access is needed to build static pages. The page shell includes a styled error route; content outages return 503 rather than a misleading 404.

Relay transport lives under `src/lib/server`. It verifies signatures, author, kind and filters, chooses the newest replaceable event, and closes requests within ten seconds. Requests retain verified partial results. List and article caches coalesce concurrent reads, expire after five minutes, and allow at most one hour of stale blog content after refresh failures. Expired missing-post results are never served as stale content during an outage. Caches are process-local and bounded; they are not persistent storage. Canary data is cached for one minute with no stale-on-error fallback. The page renders the signed statement verbatim, escaped as text.

The content security policy permits same-origin code and the existing `analytics.ipf.dev` service. Inline style attributes remain allowed for measured artwork and the live design reference; inline executable scripts require SvelteKit's generated hashes/nonces. Blog images may use HTTP(S) origins. Framing is denied, content sniffing is disabled, and cross-origin referrers are limited. Vercel applies the static-asset headers as well. Keep deployment policy in sync with the local server hooks.

Every page sets its title, description, canonical URL and link-preview tags through `src/lib/components/site/PageMeta.svelte`; helpers and guide/breadcrumb structured data live in `src/lib/seo.ts`. Platform guides add the platform to the document title so Android and iOS pages stay distinct. Only the design-system reference and not-found pages are noindex; outage errors stay retryable.

`/llms.txt` and `/llms-full.txt` retain their public URLs and are generated from the overview, FAQ and guide sources. They no longer claim to contain full upstream documentation. The sitemap reports article modification dates and does not invent fresh modification dates for static pages.

Agent setup prompts live in `agent-setup` fences in `src/lib/content/agents.md`; the guide's visible prompt containers, copy controls and text export share this source. Guide Markdown is rendered once per server instance; page data contains either one article or sections with prompts, without a duplicate full article. Keep the runtime-specific prerequisites and installation-approval step when updating them.

The source-map-js override applies the 1.2.2 [source-map denial-of-service fix](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). Recheck and remove it once upstream dependencies resolve the patched version without it. SvelteKit 3 requires patched `cookie` and `devalue` versions itself, so their former overrides were removed.

The glob override raises `@vercel/nft`'s transitive glob past the [AbortSignal cancellation bypass](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), whose only patched version is 14.0.2. `@vercel/nft` still declares `glob@^13`, so this crosses a major boundary deliberately; glob 14 also pulls the minimatch 11 line, which clears the [globparts amplification advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249). The Vercel build output was compared file by file before and after the override and was unchanged. Remove the override once `@vercel/nft` depends on glob 14 itself.

Existing `/images/rebuild/` paths are stable public asset URLs retained for compatibility. Site components and styles use durable `site` naming. The design system's documentation catalog is isolated from normal page runtime imports; small generated constants supply breakpoint and copy-feedback behavior.

Every Download button points at a real store destination: the App Store listing for iPhone, and Zapstore, Google Play or the GitHub release for Android. All of them are included in the structured download URLs. The iPhone link uses the locale-neutral `apps.apple.com/app/id...` form so it resolves to the visitor's own storefront.

## Artwork sources

Manrope is self-hosted through `@fontsource-variable/manrope`. The Vite build keeps every subset an external file: Vite inlines small assets as data: URIs by default, and the `font-src 'self'` policy in `vite.config.ts` blocks an inlined font, so the cyrillic-ext subset silently failed to load until inlining was disabled for font files. The canonical WN mark, supporter logos, social preview and application icons remain in `static/`.

The IPF supporter lettermark was adapted from the [official IPF favicon](https://ipf.dev/favicon.svg) on September 15, 2026: its straight-edged letter contours were traced into SVG, the square background removed, and the letters made black as requested. Its optical frame and the OpenSats frame are documented in the design-system README; original letter shapes and proportions are preserved.

Current illustrations in `static/images/artwork/` are the user-approved WebPs from `/Users/vladimirkrstic/Workspaces/ffmpeg-tools/output/half-size-webp-2026-09-13`, supplied September 13, 2026. Keep the approved `NAME.webp` source files byte-for-byte. Use those originals to generate the delivery sizes below. Source dimensions and visible alpha bounds (above 16, excluding near-transparent export noise) live in `src/lib/design-system/artwork.ts`. The shared viewport preserves proportions and uses the approved artwork layout.

Artwork lazy-loads 512px, 1024px or full-width AVIF, with WebP at the same widths for browsers without AVIF. Generate the AVIF derivatives with ImageMagick and libheif using `magick INPUT.webp -filter Lanczos -resize WIDTHx -quality 65 -define heic:speed=5 NAME-WIDTH.avif`. Omit resizing for `NAME.avif`.

Generate WebP derivatives with `ffmpeg -i INPUT.webp -frames:v 1 -vf 'scale=WIDTH:-1:flags=lanczos' -c:v libwebp -compression_level 4 -quality 78 -pix_fmt yuva420p NAME-WIDTH.webp`. Use `512` or `1024` for `WIDTH`.

| Site asset | Supplied file | Placement |
| --- | --- | --- |
| `conversation.webp` | `Private Conversation-half.webp` | Private messages. Private groups. |
| `identity-balloon.webp` | `Woman With A Balloon-half.webp` | No phone number. No email. |
| `agent-contact.webp` | `Agent-half.webp` | All your AI in a single app |
| `network-flower.webp` | `Girl With A Flower-half.webp` | No central server. No lock-in. |
| `band.webp` | `Band-half.webp` | We can’t lock you in. |
| `children-plant.webp` | `Children Holding Plant-half.webp` | Open source. Open standards.; Contribute introduction |
| `smith-chain.webp` | `Smith & Chain-half.webp` | Built with the community.; Download feedback section |

The seven distinct active illustrations total 1.97 MB. `Explorer Boy-half.webp` is not used in the selected composition. Earlier `/images/rebuild/` URLs remain available for compatibility. Original Figma exports came from the [Marketing file](https://www.figma.com/design/JnQBwAwtSteJR3NO0iVPyp/05.-Marketing?node-id=25-2): lantern `25:18`, roots `112:2`, identity `25:187`, community `120:17`, agents `25:303`, open `35:21`.

## Content verification

The website copy is editable, but security and availability claims need source verification. Consult the [Marmot protocol](https://github.com/marmot-protocol/marmot), [MLS standard](https://www.rfc-editor.org/rfc/rfc9420.html), native [iOS](https://github.com/marmot-protocol/whitenoise-ios) and [Android](https://github.com/marmot-protocol/whitenoise-android) clients, and [agent integration documentation](https://github.com/marmot-protocol/mdk/blob/master/integrations/README.md). Platform statements must agree with the current Download destinations; privacy disclosures must agree with the policy.

Do not equate identity-key reuse with synchronized message history, claim guaranteed anonymity or connectivity, or imply that encrypted agent transport makes a cloud model run locally. Preserve donation addresses, payment URIs and download destinations unless an update is explicitly approved.

Responsive release review should cover desktop, tablet, 320px, keyboard navigation and actual browser 200% zoom. A narrower viewport alone is not proof of a completed browser-zoom check.

The security contact in `static/.well-known/security.txt` uses the [published IPF security address](https://raw.githubusercontent.com/marmot-protocol/marmot/master/dependency_reqs.md), replacing the archived app repository. Confirm that mailbox ownership remains current during release review.

## Canary attestations

The `/canary` page fetches signed White Noise canary attestations from Nostr.

Current setup:
- custom immutable event kind: `303`
- author pubkey: `75d737c3472471029c44876b330d2284288a42779b591a2ed4daa1c6c07efaf7`
- relays:
  - `wss://relay.primal.net`
  - `wss://nos.lol`
  - `wss://relay.ditto.pub`
  - `wss://relay.eu.whitenoise.chat`
  - `wss://relay.us.whitenoise.chat`
  - `wss://relay.jeffg.fyi`

Recommended event shape for published canary events:
- `kind: 303`
- `content`: the human-readable canary statement
- tags:
  - `title`
  - `t=canary`
  - `t=attestation`
  - `r=https://www.whitenoise.chat/canary`
  - one `relays` tag containing all publication relays

Example tag set:

```text
["title", "White Noise Canary — March 30, 2026"]
["t", "canary"]
["t", "attestation"]
["r", "https://www.whitenoise.chat/canary"]
["relays", "wss://relay.primal.net", "wss://nos.lol", "wss://relay.ditto.pub", "wss://relay.eu.whitenoise.chat", "wss://relay.us.whitenoise.chat", "wss://relay.jeffg.fyi"]
```

### Publishing a canary with `nak`

Use the helper script in this repo:

```bash
NOSTR_SECRET_KEY=<white-noise-nsec> bun run canary:publish
```

You can optionally override the generated title:

```bash
NOSTR_SECRET_KEY=<white-noise-nsec> bun run canary:publish -- "White Noise Canary — March 2026"
```

The script generates the standard canary text automatically using the current date, publishes a kind `303` event to all configured relays, adds a single `relays` tag listing those relays, and includes the canonical `/canary` page in the `r` tag.

To publish one or more events with historical dates, repeat `--date`. Historical events use noon UTC on the specified date for `created_at`; the script refuses a date until that time has passed, because relays reject future-dated events. It displays the dates and asks for confirmation before signing and publishing them:

```bash
NOSTR_SECRET_KEY=<white-noise-nsec> bun run canary:publish -- \
  --date 2026-04-30 \
  --date 2026-05-31 \
  --date 2026-06-30 \
  --date 2026-07-31
```

Pass `--yes` to skip the batch confirmation in an already-approved, non-interactive run. Before publishing, the script verifies that `NOSTR_SECRET_KEY` belongs to the White Noise pubkey. The secret is read from the environment and is not passed in the `nak` process arguments.

### Dry-run the event shape

To inspect the exact unsigned event JSON before signing or publishing:

```bash
./scripts/publish-canary.sh --dry-run
```

You can also provide a custom title:

```bash
./scripts/publish-canary.sh --dry-run "White Noise Canary — March 2026"
```

Dry-run historical events by repeating `--date`:

```bash
./scripts/publish-canary.sh --dry-run \
  --date 2026-04-30 \
  --date 2026-05-31
```

This prints the event through `jq`, including:
- `kind`
- `content`
- the full `tags` array

## Release considerations

- The documented iOS baseline is older than the release currently on the App Store. The compatibility guide records that gap; a source review of the shipping build is still outstanding.
- `bun audit` reports a low-severity [deepmerge prototype-poisoning advisory](https://github.com/advisories/GHSA-gcqx-w48m-w2h4) reached through `@sveltejs/vite-plugin-svelte`. No patched deepmerge exists: 4.3.1 is both the newest release and the last affected one, so no override can clear it. It is build-time tooling that merges project config rather than untrusted input. CI passes `--ignore=GHSA-gcqx-w48m-w2h4` so it does not fail the build while every advisory outside the ignore list, low included, still does; the severity threshold is deliberately left alone. Drop the flag when vite-plugin-svelte drops the dependency or deepmerge ships a fix.
- `bun audit` reports a high-severity [picomatch ReDoS advisory](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) for crafted extglob patterns. Every release up to 4.0.7, the newest, is affected, so no upgrade or override clears it. Only build and test tooling (Vite, Vitest, svelte-check and Vercel's file tracer) reach it, and they match globs written in project config, never request input. CI passes `--ignore=GHSA-fc5q-39xc-vjpf`; drop the flag once picomatch ships a fix.
- The pale hero gray is an accepted exception to large-text AA contrast, recorded in the design system.
- “Holding Ourselves to It” on Privacy Matters contains absolute privacy/anonymization claims that conflict with the policy's stated limitations. That copy still needs a separate content review; the canonical policy is unchanged.
- Vercel's build tracer reports the optional `supports-color` dependency of `debug`. Local production builds and tested routes work without it.

Before publishing, verify deployed headers and domain redirects, check mobile Safari on a physical device, and resolve the outstanding content and store-destination decisions. Keep dated test results and browser evidence in ignored `tmp/` or `output/`, rather than maintaining a second release log here.

Favicon artwork uses the exact path from `static/images/logomark.svg`, centered without distortion in a square: white on ink for light mode, ink on white for dark mode. `favicon.svg` follows device appearance without JavaScript; the theme controller selects explicit SVG, PNG and ICO variants when running. SVG is preferred, with a 96px PNG and multi-resolution 16/32/48/64/256px ICO fallback. The 180px Apple touch icon and 192/512px maskable manifest icons use the white-on-ink version; installed icons are not live theme controls. Maskable exports keep the complete mark inside the central 80% safe circle. Raster assets were rendered from these vector paths at 4× output resolution and downsampled, with independently rendered ICO entries. Regenerate them from the canonical path if the mark changes; never wrap raster data in SVG.
