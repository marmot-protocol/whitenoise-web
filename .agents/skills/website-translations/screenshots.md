# Localized screenshots

Guides show the app in the reader's language when a capture exists for it, and the English capture otherwise. Provenance rules for every capture are in `docs/documentation-maintenance.md` ("Screenshots"); they apply to localized captures too.

## Capture

- Start with the app build or source revision used for the English image. If a language requires a different build, verify the controls and actions shown against the guide and record the actual build for that image. Use synthetic accounts and messages in every capture.
- For Android source renders, find the snapshot in the English record’s `sourceImage` and run its screenshot test at the pinned commit. Set the locale in the test’s Robolectric configuration (for example `qualifiers=de` in `robolectric.properties`, or `b+zh+Hant` for Traditional Chinese). Use a leading `+` on the test’s screen qualifiers so it retains the locale and screen geometry. If the fixture hardcodes an interface label, load the app’s string resource in the test and describe that change in the capture record.
- Android device captures: switch the app language per app (`cmd locale set-app-locales <package> --user <user> --locales <tag>`), navigate by the localized labels, and reset the app locale afterwards.
- For Linux, select the language in the verified release package and use the same headless, network-isolated setup as the English captures.
- For iOS, use the app language in the simulator with the English capture’s source revision, configuration and device model. Record the actual runtime and executable digest.
- A language the captured build does not ship has no localized capture; the English image stays.
- Look at every image before recording it: right screen, right language, nothing private.

## Record

1. Save the PNG as `static/docs/<platform>/<locale>/<name>.png`, with the English file name.
2. Add it under the capture's `locales.<locale>` in `src/lib/content/documentation-captures.json`. Include `imageSha256`, `dimensions`, `capturedAt`, and `presentation` with `crop`, `highlights` and translated `alt`. For a device capture record `apkSha256` and `cleanupVerified`. For a source render record `source`, `test` as `Class#method`, and `qualifiers`. For a desktop capture record `packageSha256` and `executableSha256`. Omitted fields inherit the English entry, so override every provenance field that differs and record any build differences that affect the instructions.
3. Measure crop and highlights on the localized image: longer labels move controls. Highlights stay inside the crop; Android device crops keep the system bars out.
4. Run `node scripts/documentation-images.mjs --write` to generate the SVG presentations, then `bun run docs:check`, which verifies digests, dimensions, crops and generated SVGs for every language.

Guide Markdown keeps the English image paths; the site swaps in the localized file when one is recorded.
