# Documentation maintenance

## Content ownership

The website maintainer owns the documentation registry and publishing checks. Platform contributors verify procedures against the source/build they use. Every guide has immutable public source references. Public baseline details live in `src/lib/content/documentation-baseline.json`; runtime verification remains separate from source review.

Edit guide Markdown under `src/lib/content/docs/`. Its registry entry in `user-documentation.json` supplies the title, description, category, platform and source references. Keep the Markdown H1 and registry title identical. Platform variants use matching paths with a platform segment such as `ios` or `macos`; the guide selector offers only registered variants of the same task. Use a shared guide for a shared concept and separate procedures for consequential differences.

Keep essential guide content in the article. Navigation and asides are omitted from negotiated Markdown.

Add each guide URL to `agent-pages.json` for deployed Markdown negotiation. The index, full text export, search and documentation sitemap derive from the registry. Preserve existing public URLs and redirects. Run `bun run docs:check`, the required repository checks and `bun run ci` before publication.

The approved Simple rows design uses native input/select controls with underlined edges, and full-row guide links with small arrows and fine separators. It reuses existing typography, color and spacing tokens. Search result counts stay readable as text; the live region announces loading or failure. A failed index keeps title/summary search available and retries through an explicit button. Full-text-only matches appear after the initial matches so they keep their positions during loading. Platform and search terms travel in the index URL; guide links carry a validated return URL and row anchor.

## Review each application release

1. Record the released platform, channel, source revision, version and minimum OS. Confirm artifact/source mapping before changing the supported baseline.
   The macOS guides follow a reviewed `whitenoise-mac` release revision (`v2026.12.21`, build 34, Developer ID notarized Direct DMG with Sparkle 2 updates). Confirm the release asset matches the reviewed source before updating the baseline.
2. Compare changed screens, labels, actions and permissions with the guide source references and screen inventory. Give onboarding, recovery and destructive actions an explicit review, because mistakes there cost users the most.
3. Update the affected prose from verified evidence, keeping important consequences before the relevant action. Obtain the required substantive prose review and exact-revision prose checks.
4. Review associated screenshots. Replace images when labels, navigation or appearance change; retain an accurate capture baseline for unchanged images.
5. Update the translations of every changed guide and its localized screenshots, following `.agents/skills/website-translations/SKILL.md`. Regenerate the app glossaries for the new revision first, because translated guides quote the apps' own labels.
6. Test links, headings, explicit platform selection, keyboard use, mobile layouts, 200% browser zoom and HTML/Markdown representations in production output and the hosted preview.
7. Publish through a reviewed PR and verify the deployed revision. Keep the previous deployment available for rollback.

## Screenshots

Capture PNGs live in `static/docs/android/`, `static/docs/ios/`, `static/docs/linux/` and `static/docs/macos/`; `documentation-captures.json` records their provenance and verification level. Android device captures record their source, CI build and image/APK digests. Keep original device evidence and private operational receipts outside the repository. Capture Android device images only with synthetic fixtures through the approved device broker. Preserve the existing preview package, signer and data.

The Android device images establish navigated device UI. Delivery was offline during capture. Keep that limit on the compatibility page; app delivery qualification requires its own evidence. Place each screenshot beside the relevant instructions as a linked thumbnail and retain its intrinsic dimensions. The integrity check verifies that every capture appears in its assigned guide.

Linux `desktop` captures run the released application in a network-isolated environment with synthetic isolated accounts. The SDL dummy video driver renders the app headlessly; these are runtime images, not source-test references. Record the package's version-pinned public GitHub asset URL and SHA-256, the executed binary's SHA-256, and each PNG's SHA-256 and pixel dimensions. GitHub does not mark the current release immutable, so retain the downloaded-byte digests. A version-tagged URL alone is no integrity guarantee. Remove the isolated account data after capture and record cleanup only after checking it.

Each desktop entry requires `kind: "desktop"`, `platform: "linux"`, `source` equal to `baseline.linux.releaseSource`, and `build` equal to `baseline.linux.releaseVersion`. Its `packageUrl` must be the matching `https://github.com/marmot-protocol/whitenoise-linux/releases/download/<build>/WhiteNoise-<build>-` asset ending in `linux-amd64.tar.gz`, `linux-arm64.tar.gz`, `x86_64.AppImage` or `x86_64.flatpak`. Include lowercase 64-character hexadecimal `packageSha256`, `executableSha256` and `imageSha256` values, `fixture: "synthetic isolated accounts"`, `runtime: "SDL dummy video driver"`, `cleanupVerified: true`, `capturedAt` (a date or UTC timestamp), `dimensions` and assigned `guides`. Use `/docs/linux/<name>.png`, with a name containing lowercase letters and hyphens, and the corresponding generated SVG `presentation`, with a full-frame or measured crop, highlights and accessible text. Desktop entries must not carry APK, Android-device or source-render claims.

Runtime captures establish only the screens and actions exercised during capture. They do not qualify package installation, vault recovery, remote signers, cross-client delivery or every distribution and package format. Record the guide's reviewed commit separately from the release capture: current-source controls may be unreleased. Verify vault recovery, remote-signer behavior and package-specific data paths before changing those instructions.

Screenshot links use native asset navigation. The Markdown renderer marks their PNG/SVG URLs with `data-sveltekit-reload` so SvelteKit does not route image enlargement through the guide loader. Check enlargement with a keyboard as well as loading the thumbnail.

iOS `simulator` entries record a source/version pair from `baseline.ios.captureBuilds`, configuration, bundle ID, simulator model and OS, executable and debug-dylib SHA-256 digests, original PNG digest/dimensions, date, synthetic fixture and cleanup status. The gate rejects unknown or mismatched source/version pairs and non-synthetic fixtures. Keep each older image's provenance when reviewing newer source. Build clean source with the production scheme and required App Group entitlements; open screens and capture through T3's device tools and their bound `agent-device` command. Use full-resolution PNGs and measured SVG crops, without modifying the app or bypassing screenshot protection. Keep build products, logs and temporary captures in ignored `tmp/`, not production assets.

The November 17, 2026 captures span two local Debug-Production builds, not App Store binaries or a physical iPhone. The reviewed iOS source is `c2ee45e980f71f175abba1948022163a9bc11cf1`, version 2026.11.16 (52); App Store availability is unverified. Seven captures use that source: composer, custom emoji, stickers, dictation, Appearance, Data Usage and diagnostics. Sixteen retain version 2026.11.10 (48); Download Storage is labelled historical because the current screen was removed. The synthetic production profile and fictional one-member group remain locally; cleanup is not verified and the pre-existing staging app was left untouched. Do not claim live transcription, delivery, push or recovery qualification. Explain differences in captions and Compatibility, and show the missing-image note only on guides without captures. Remaining shared-media, group-relay, moderation and scanner coverage is tracked in [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

## Deferred release automation

The owner requested release-driven maintenance scheduling later. No timer is installed by this PR. Once maintainers and the baseline map are established, a scheduled consumer should read the shared Gitcrawl collector, detect a new platform/channel release, compare its source with the recorded baseline and queue a documentation review. Reuse existing collection, leases and logs. Surface stale or missing release evidence. Keep publication behind factual review and website checks; the timer must retain its event/source identities, affected pages, decision, outcome and next action for troubleshooting.

## Preview and rollback

The existing Vercel Git integration supplies PR previews. Verify the exact PR head and CI before sharing its deployment. Current preview protection may require an authorized shareable link. Keep protection secrets private. Test the preview before merging to the production branch. A local HTML attachment supplements visual discussion; the hosted preview exercises routing, assets, headers and server responses.

Screenshot presentation uses measured SVG viewports around the original PNG pixels. Android device status and navigation bars stay outside each viewport; desktop images may use the full frame. Keep captions useful without the image, use highlights sparingly, and verify each outlined control against the captured UI. Run `node scripts/documentation-images.mjs --write` after changing a presentation. The integrity check compares the generated SVG with the original capture and rejects crop or highlight bounds outside the reviewed region. Cropping is presentation, not redaction: the embedded original remains recoverable. Use synthetic accounts exclusively. Synthetic conversations should use playful fictional text, with no personal accounts or internal test labels visible.


## Screen coverage

`src/lib/content/documentation-screens.json` maps main user-facing screens to guide sections at the recorded source revisions. Internal containers are listed separately. Each screen records whether text is sufficient, an existing capture illustrates it, or an iOS image is delegated. Tests reject missing guide sections, duplicate screen entries and unknown image references. Refresh this inventory when reviewing a new app revision; it does not discover future screens automatically. Include navigation destinations as well as files named Screen or View, because a route can live in another file.

The current inventory covers 123 screens. Eleven Android device captures and twenty-four Android UI reference renders illustrate selected tasks. Eleven Linux runtime captures illustrate all twelve Linux guides, with a release baseline separate from the source-screen inventory. Twenty-three iOS simulator captures illustrate twelve guides, including onboarding, profile sharing, group setup, messaging, settings and storage. The iOS review also covers the two shared key/relay guides; the first-message guide needed no behavioral change. Profile Keys blocks device screenshots. Blank-field UI references can illustrate backup controls; keep key material out of images and preserve screenshot protection. Uncaptured iOS destinations remain explicitly marked in the inventory. Every guide remains usable without images.


Protected onboarding forms use unchanged PNG references from the Android app’s screenshot tests, pinned by source URL and image digest. Their `source-render` evidence kind carries no APK or device-cleanup claim. The integrity gate keeps these evidence types separate, preserves pixels and validates crop bounds. Device images retain the original cleanup, APK and system-bar requirements. Never bypass an app’s screenshot protection to make documentation images.
