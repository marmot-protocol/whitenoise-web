# Android guide renders

`DocsGuideScreenshotTest.kt` renders the Chats and Sign up illustrations for the guides in English and nine other languages (`de`, `es`, `fr`, `it`, `pt`, `ru`, `tr`, `zh`, `zh-hant`). It draws the app's own screens. The chat names and messages in `docs-guide-chats.json` are fictional. The sign-up name "Scarlet Penguin" came at random from the word lists of the app's name generator.

Nothing in this directory is built or deployed with the website.

## How to update

1. Check out `whitenoise-android` at a release tag.
2. Copy `DocsGuideScreenshotTest.kt` to `app/src/test/java/dev/ipf/whitenoise/android/ui/screenshot/` and `docs-guide-chats.json` to `app/src/test/resources/`.
3. Run `./gradlew :app:recordRoborazziDevZapstoreDebug --tests '*DocsGuideScreenshotTest*'`.
4. Check every image in `app/src/test/snapshots/docs_guide_*.png`. Copy them to `static/docs/android/`, then update the records in `src/lib/content/documentation-captures.json` and the revision in `documentation-baseline.json`.
5. Run `node scripts/documentation-images.mjs --write` and `bun run docs:check` in this repository.
