# Linux and Windows diagnostics and local logs

<a id="linux-diagnostics-and-local-logs"></a>

White Noise on Linux and Windows has a diagnostics-sharing switch and a separate audit-log recorder. Both are off until you enable them. Turning on one is not the same as turning on the other.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified. These controls and the retention information differ from the Android and iOS guides.

## Share usage and diagnostics

Open **Settings > Privacy & storage**, then find **Share usage and diagnostics** under **Usage reporting**.

When enabled, it shares aggregate performance timings and relay diagnostics. The disclosure lists:

- A random installation identifier used until you turn sharing off.
- App and device details, including app version and operating-system information.
- Relay labels.

The collector also receives your IP address. Message contents and account or group identifiers are excluded from this diagnostics stream. Usage-event export is not configured in this release; the switch's name should not be read as a promise that every kind of product analytics is collected.

The default metrics collector is `https://otlp.ipf.dev/v1/metrics`. A custom `observability.toml` configuration can change the destination. The app says its retention policy has not been verified, so the mobile guides' retention periods do not establish a retention guarantee for the desktop app.

Turn the switch off to stop future diagnostics uploads. Data already sent cannot be recalled. If changing the setting fails, the app shows **Couldn't change diagnostics sharing. Please try again.** Do not treat a failed change as confirmation that sharing is enabled.

## Record and inspect audit logs

Open **Settings > Advanced** and find **Audit logs**. Turn on **Audit logs** only if you need to record group diagnostic activity. The page describes identifiers as hashed; hashing alone does not make a log safe to publish.

Choose **Refresh** to reload **Audit log files**. Each row shows a filename, size and, when available, modification time. An empty list says **No audit log files.**

The page provides a recording toggle and file deletion, not the mobile **Export Latest Audit Log** or **Share group diagnostic logs** controls. Turning off metrics sharing does not turn off this recorder.

The client also configures an audit-log collector at `https://otlp.whitenoise.chat/v1/logs`, unless overridden. The app's screens do not establish that service's upload behavior or retention policy. Do not assume the presence of a local log list means logs can never be transmitted, or apply the metrics stream's identifier exclusions to audit logs.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Audit logs settings from an earlier release, with recording off, Refresh and an empty log-file list." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Shown from an earlier release (v2026.10.6-build.1), where Advanced used tabs. The current release puts Audit logs directly under Settings > Advanced. Audit recording is separate from diagnostics sharing, and this isolated account has no recorded audit files. Select the image to enlarge.</figcaption></figure>

## Delete a log

> **Before deleting:** Deletion permanently removes the selected local file. Keep it if support needs it. Deleting a local file does not recall any copy already shared elsewhere.

1. In **Audit log files**, choose **Delete** beside the file.
2. Check the filename again, then choose **Confirm delete**.
3. Read the resulting status. If the file was being recorded, White Noise starts a fresh file and recording continues.

Turn off **Audit logs** as well if you want recording to stop. The file list can then be refreshed without enabling recording again.

## Gather a useful problem report

Start with the app version from **Settings > Help & about**, your package (Windows installer or portable zip, AppImage, Flatpak or tarball), your Windows version or Linux distribution, and a short description of what you did. Include the error text and whether the account uses a local key or remote signer. For connection problems, note the connected-relay count under **Settings > Connection > Relay status**.

**Settings > Advanced > Developer mode** adds **Debug** and the **KP inspector**. Technical screens can expose account and group information. Review screenshots and logs before sending them; never include an nsec, vault password, signer pairing secret, or backup password.

These guides have no verified log-export procedure. Ask support which file they need and how to send it before copying files from the app's folders. See [Report a problem](/docs/troubleshooting/report-problem) and the [privacy policy](/privacy).
