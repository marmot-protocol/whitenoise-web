# macOS diagnostics and local logs

White Noise for macOS has two optional sharing settings, and both apply to every account on this Mac. Uploads start only after you turn sharing on. You can also choose how long logs stay on your Mac, clear them, and export audit logs. See the [privacy policy](/privacy).

Text follows the [reviewed macOS source](/docs/compatibility#macos).

The first time you reach Chats, a **Help Improve White Noise** sheet offers the same two settings. Both start off, and closing it without turning one on records both as off. You can change them later.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Help Improve White Noise sheet in White Noise for macOS with both optional sharing switches turned off." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">The first-run Help Improve White Noise sheet with both sharing choices off by default. Select the image to enlarge.</figcaption></figure>

## Open the controls

Open Settings, then **Privacy & Security**. The sharing settings are under **Diagnostics & Improvements**.

## What each setting shares

| Setting | What is uploaded |
|---|---|
| Share usage and telemetry | Feature usage counts and app performance metrics. Usage data uses temporary session identifiers, and telemetry uses an installation identifier that can be reset. Neither includes account or group identifiers. |
| Share group diagnostic logs | Technical logs that include group and message identifiers, timestamps and membership changes, with members identified only by hashed references. They never contain message contents, profile names, group names or private keys. |

> **Before you turn on log sharing:** logs already stored on this Mac may also be uploaded.

With usage sharing on, **Usage** and **Telemetry** show whether each can send, for example **Ready to share** or **Not configured**.

White Noise servers delete group diagnostic logs after 30 days, telemetry after 90 days and product analytics after 180 days. Turning sharing off stops new recording and new automatic uploads, though a batch already uploading may finish. It doesn't delete data already stored on this Mac or on the servers.

## Stored logs

**Stored Diagnostic Logs** shows how much is stored **On this Mac**, or **No logs stored on this Mac**.

- **Upload Now** sends stored logs without waiting for the next automatic upload.
- **Clear Logs…** opens **Clear diagnostic logs?**. Click **Clear Logs** to permanently remove all recorded diagnostic activity from this Mac. Your sharing setting stays the same, and copies already uploaded stay on the servers.

Under **Log Retention**, **Keep logs for** sets how many days logs stay on this Mac, and **Storage limit per account** caps how much space they use. Older logs are deleted automatically. Over the storage limit, the oldest logs that were already sent, or have nowhere to be sent, are deleted first; logs waiting to be sent are kept until they reach the age limit.

## Export audit logs

1. Open Settings, then **Developer Tools**, and turn on **Developer mode**.
2. Under **Audit Log Files**, click **Export…** next to a file and choose where to save it.

Logs can include group and message identifiers. Check an export before you send it, and share it only with someone you trust.

## Other tools

With **Developer mode** on, **Developer Tools** also shows where White Noise keeps its data on this Mac, with **Show in Finder**, and pages for **Key Packages** and **Quarantined Groups**. **Key Packages** shows the active key packages **Current on this Mac**, **Other Key Packages on Relays** (labelled **Quantum-Safe** or **Classical**) and **Relay Event History**, with **Refresh** to query your relays. A group is quarantined when White Noise can't safely load its stored encryption state on this Mac. **Retry Recovery** tries again without deleting history or rejoining the group.

## Report a problem

In Settings, open **Support** and click **Start Chat** or **Open Chat** to ask a question or report a problem. Describe what happened before you send any logs. See [Report a problem](/docs/troubleshooting/report-problem).
