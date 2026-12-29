# Compatibility

This page lists the release and source baselines these guides were checked against. Other guides link here to keep version details in one place. See [Download](/download) for iPhone, Android, Mac, Windows and Linux packages.

## Platform baselines

### iPhone

Requires iOS 18 or newer. Get it from the App Store; see [Download](/download).

- App Store release: on December 20, 2026, the App Store offered version 2026.11.16, released November 18, 2026. The App Store listing does not show a build number.
- Reviewed source: version 2026.12.18, build 61, commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc` on the iOS `master` branch, checked on December 20, 2026. This is the build being tested for the next App Store release. It adds linked devices, quantum-safe encryption status, agent sessions in chats and other controls that version 2026.11.16 lacks. If your app shows 2026.11.16, some steps describe controls you don't have yet.
- Current-build images: Welcome, Sign In, Chats, Settings, Devices, Appearance, Privacy & Security, Data & Storage, Manage Storage, AI Agents, New Poll, Group Info, Group Relays and Group Moderation were captured on December 21, 2026 from an unchanged local Debug-Production build of the reviewed source, version 2026.12.18 (61), commit `0d165f0a4243c55a2b9b3594cb31cea6380441cc`. They show a synthetic profile and a fictional one-member group, not personal conversations.
- Earlier images: the message composer, custom emoji, stickers, dictation controls and diagnostics use version 2026.11.16 (52), source `c2ee45e980f71f175abba1948022163a9bc11cf1`. Other selected screens use version 2026.11.10 (48), source `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`. The older **Download Storage** image is labelled as historical: that screen was removed from the reviewed source. Each capture retains its own source and build in the image inventory.
- Capture environment: iPhone 17, iOS 27.2 Simulator (November 17 and December 21, 2026). These are not App Store binaries or physical-iPhone captures. Hold-to-dictate and voice-message **Transcribe** require iOS 26 or later and a supported speech model; the app itself still supports iOS 18.
- Missing checks: live speech transcription, physical-device and App Store build testing, linking devices, quantum-safe upgrades, cross-device message delivery, push notifications, recovery and moderation. Notifications and diagnostic sharing were off during capture. The synthetic profile and one-member group remain in the local production app; cleanup has not been verified. The pre-existing staging app was left untouched. Remaining image coverage is tracked in [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14).

### Android

Requires Android 11 or newer. Get it from Zapstore (recommended), Google Play or GitHub; see [Download](/download).

- Latest public release: `android-v2026.11.17`.
- Reviewed source: version 2026.12.18, build 31, commit `a9e483251263dc3d31e32530527958b93eb4e98f`. Controls documented from the reviewed source may be newer than the latest public release until 2026.12.18 is published.
- Evidence: source review. English device screenshots from the CI preview build of [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879), source `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`, Android SDK 37, synthetic test data, navigated on a device. That build predates version 2026.11.17. Some screens have changed since then; where a screenshot differs from the app, the guide text follows the reviewed source.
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

### macOS

Requires macOS 15.6 or newer on a Mac with Apple silicon. Get the Developer ID notarized disk image (`White-Noise-macOS-arm64.dmg`) from [Download](/download) or [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest), or build it from the [source repository](https://github.com/marmot-protocol/whitenoise-mac); see [Install and set up White Noise](/docs/get-started/install/macos).

- Release: `v2026.12.21`, build 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, checked on December 21, 2026. Direct DMG builds include automatic updates via Sparkle 2 (**White Noise > Check for Updates…**).
- Screenshots: sixteen English captures from an unchanged local Debug build of `v2026.12.21` (build 34) on macOS 27.2.1, using synthetic profiles and a fictional two-member group with diagnostics sharing off. Isolated development data was removed after capture.
- Missing checks: end-to-end delivery across separate devices, desktop notification actions, device linking and recovery.

### Agent connector computer

The current website setup guide lists Mac and Linux. Windows support is unknown.

## What this means

- iOS and Android instructions use the reviewed sources above. The reviewed iOS source is newer than the App Store version. iOS screenshots span three separately identified local builds, including fourteen captures from the reviewed 2026.12.18 (61) build. If a control differs, compare your app version with its platform baseline and update the app when a newer release is available.
- macOS instructions use the reviewed release above. If a control differs, compare your app version with the macOS baseline and choose **White Noise > Check for Updates…** (or install the latest DMG from GitHub Releases).
- Linux and Windows instructions follow the latest stable release. The desktop app uses a password-encrypted vault and has its own backup procedure; phone recovery instructions do not apply to that vault.
- Device screenshots use synthetic test data and show how to move through the app. Message delivery between real devices was outside their scope. Additional app illustrations use the Android project's checked-in UI reference renders from version 2026.11.17. They illustrate controls without claiming that those features ran on a device. The Android illustrations for the Chats and Sign up screens are renders of version 2026.12.21 showing fictional chats and a randomly generated name.
- The guides were checked against these sources and remain untested end to end on each release.
- Mixed app versions and mixed clients remain untested together as a whole.
- On Android, the reviewed iOS source and macOS, you can link devices to use the same account across them; compatible chats can join and share earlier messages (see [Linked devices](/docs/using/devices/android) on Android, [Devices](/docs/settings/ios#devices) on iOS and [Link this Mac to another device](/docs/using/recovery/macos#link-this-mac-to-another-device) on macOS). Linked devices are also new in the Linux and Windows app and untested for these guides; without linking, a second installation does not sync your history.
- Agent connectors run on your Mac or Linux computer, separately from the phone app.

For the pinned MDK source, Rust toolchain and focused test result, see [Build quickstart](/docs/build/quickstart).

## Find your version

On iPhone, open Settings, then General, then iPhone Storage, and select White Noise to see the version you have installed. On Android, open **Settings > Help & support > Help > About & licenses**. **Version** and **Build** show what is installed. Compare them with the release names on GitHub Releases, such as `android-v2026.11.17`. Android's system app details for White Noise also show the version.

On Windows and Linux, open **Settings > Help & about** and compare the version with the desktop app's GitHub release tag.

On macOS, open Settings. The version and build are at the bottom of the sidebar, after **White Noise ·**.

## Report a problem

When you report a problem, include your platform and OS version, plus your app version and build. Remove other people's details from any screenshots first. Then follow [Report a problem](/docs/troubleshooting/report-problem).
