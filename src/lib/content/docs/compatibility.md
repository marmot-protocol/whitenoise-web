# Compatibility

This page lists the release and source baselines these guides were checked against. Other guides link here to keep version details in one place. See [Download](/download) for iPhone, Android, Windows and Linux packages.

## Platform baselines

### iPhone

Requires iOS 18 or newer. Get it from the App Store; see [Download](/download).

- App Store release: version 2026.11.16, released November 18, 2026. The App Store listing does not show a build number. The newest 2026.11.16 tag is build 52, `v2026.11.16-build.52`.
- Reviewed source: version 2026.11.16, build 52, commit `c2ee45e980f71f175abba1948022163a9bc11cf1`, checked on November 17, 2026. After the build 52 tag it adds one fix for scrolling in pinned conversations and test changes; none of these change the guides.
- Current-build images: the message composer, custom emoji, stickers, dictation controls, Appearance, Data Usage and diagnostics were captured from an unchanged local Debug-Production build of that source. They show a synthetic profile and a fictional one-member group, not personal conversations.
- Earlier images: other selected screens use version 2026.11.10 (48), source `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. The older **Download Storage** image is labelled as historical: that screen was removed from the reviewed source. Each capture retains its own source and build in the image inventory.
- Capture environment: iPhone 17, iOS 27.2 Simulator, on November 17, 2026. These are not App Store binaries or physical-iPhone captures. Hold-to-dictate requires iOS 26 or later and a supported speech model; the app itself still supports iOS 18.
- Missing checks: live speech transcription, physical-device and App Store build testing, cross-device message delivery, push notifications, recovery and moderation. Notifications and diagnostic sharing were off during capture. The synthetic profile and one-member group remain in the local production app; cleanup has not been verified. The pre-existing staging app was left untouched. Remaining image coverage is tracked in [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requires Android 11 or newer. Get it from Zapstore (recommended), Google Play or GitHub; see [Download](/download).

- Release: `android-v2026.11.17`, build 27, source `045fd9be34aa05de3347a9337622c6a671a8a703`.
- Evidence: source review of the release. English device screenshots from the CI preview build of [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), source `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, synthetic test data, navigated on a device. That build predates the release by four media and picture-loading changes, chat header shortcuts, the PDF and HTML reader and a Members page fix. None of these change the screens shown.
- Missing checks: full delivery testing.

Localized Android device captures use the CI preview of [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) with synthetic test data.

<a id="linux"></a>

### Linux and Windows

The desktop app runs on Windows 10 or newer and on Linux. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) provides a Windows installer and portable zip for x86-64, an AppImage and Flatpak for x86-64, and portable tarballs for x86-64 and ARM64. Portable tarballs require glibc 2.39 or newer. See [Install and set up White Noise](/docs/get-started/install/linux).

- Latest stable release: `v2026.11.27-build.2`, published November 27, 2026. (A newer pre-release, `v2026.11.28-build.1`, is also published on GitHub Releases and supplies selected localized captures.)
- Reviewed source: the release commit, `084ac37092f613167f255546fb26e331540aeb98`.
- Screenshot source: the earlier release `v2026.10.6-build.1`, build `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`. Its x86-64 portable tarball was checksum-checked, launched and navigated with SDL's dummy video driver, synthetic accounts and networking turned off. Captions say where the current release looks different.
- Windows evidence: the release's asset list and `SHA256SUMS.txt`, the installer's file header, which carries no code signature, and the portable zip's file list. Install location, data folder, updates and uninstall behavior come from the app source and its Velopack 1.2.158 updater.
- Missing checks: running either Windows package, AppImage and Flatpak installation, remote signers, linked devices, full recovery, desktop notification integration and cross-client delivery.

### Agent connector computer

The current website setup guide lists Mac and Linux. Windows support is unknown.

## What this means

- iOS and Android instructions use the reviewed sources above. iOS screenshots span two separately identified local builds. If a control differs, compare your app version with its platform baseline and update the app when a newer release is available.
- Linux and Windows instructions follow the latest stable release. The desktop app uses a password-encrypted vault and has its own backup procedure; phone recovery instructions do not apply to that vault.
- Device screenshots use synthetic test data and show how to move through the app. Message delivery between real devices was outside their scope. Additional app illustrations use the Android project’s checked-in UI reference renders at the reviewed source. They illustrate controls without claiming that those features ran on a device.
- The guides were checked against these sources and remain untested end to end on each release.
- Mixed app versions and mixed clients remain untested together as a whole.
- Linked devices are new in the Linux and Windows app and untested for these guides. Without linking, a second installation does not sync your history.
- Agent connectors run on your Mac or Linux computer, separately from the phone app.

For the pinned MDK source, Rust toolchain and focused test result, see [Build quickstart](/docs/build/quickstart).

## Find your version

On iPhone, open Settings, then General, then iPhone Storage, and select White Noise to see the version you have installed. On Android, open **Settings > Help & support > Help > About & licenses**. **Version** and **Build** show what is installed. Compare them with the release names on GitHub Releases, such as `android-v2026.11.17`. Android's system app details for White Noise also show the version.

On Windows and Linux, open **Settings > Help & about** and compare the version with the desktop app's GitHub release tag.

## Report a problem

When you report a problem, include your platform and OS version, plus your app version and build. Remove other people's details from any screenshots first. Then follow [Report a problem](/docs/troubleshooting/report-problem).
