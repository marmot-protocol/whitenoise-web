# Translate messages

Translation is handled by **Offline Translator**, a separate app that runs translation on your device. White Noise passes message text to that app, and you manage language packs inside it.

> **Privacy:** Offline Translator may write messages and translations to Android system logs. White Noise can't guarantee the security of text handled by another app.

## Set up Offline Translator

White Noise works only with Offline Translator signed by its original developer, version 0.8.3 or newer. A copy signed by anyone else is refused, and no text is sent to it.

1. Open **Settings > Voice & language > Translate** and tap **Install Offline Translator**. On most phones this opens Offline Translator in Zapstore, or its Zapstore page in your browser. On other devices it opens [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) on the publisher's GitHub release page.
2. Open Offline Translator and install the language packs you need. Install a pack for each language you want to translate from and into.
3. Return to White Noise. Touch and hold a text message, then tap **Translate**.

The first time you translate, the app shows a privacy notice. Tap **Accept** to continue. The engine detects the message language and translates into the chat's target language. Messages longer than 16,384 characters can't be translated.

When the translation is ready, a button beside the message switches between the translation and the original. It shows a progress ring while the app is **Translating on device…**. See [Translate a message](/docs/using/messages/android#translate-a-message) for the message controls.

### Translate before you send

Add the **Translate** shortcut to the composer, or turn on **Translate** there, to translate your own text. The first use shows the same privacy notice. The composer shows **Translation appears here** and **Will send**, and sends the translated text, not your original. Send is blocked while the translation is missing, pending or out of date. The target for outgoing text is saved for each chat. If you dictate while **Translate** is on, the dictated text is translated when dictation ends. If the app can't detect the language, it asks you to type a bit more.

### Troubleshooting

- **Install Offline Translator to translate on this device:** Install it using the steps above.
- **This engine is unverified or unsupported. No text was sent:** Install Offline Translator from its original developer using the steps above.
- **This Offline Translator version isn’t supported. Update it, then retry:** Update Offline Translator to version 0.8.3 or newer.
- **Couldn’t reach Offline Translator. Open it once, then retry:** Open Offline Translator, then return and try again.
- **Offline Translator stopped or took too long. Retry:** Try again. Long messages take longer to translate.
- **Choose a source language and retry:** The app couldn't detect the language. Choose it in the engine, then try again.
- **Install the source language pack in the engine:** Open Offline Translator, install the pack for that language, then try again.
- **This language needs a newer Offline Translator:** Update Offline Translator, then try again.
- **Translation failed. Check language packs in the engine, then retry:** Open Offline Translator and check that the packs you need are installed.
- **Translation unavailable. Tap Translate to try again:** Tap **Translate** again.
- **No app could open Offline Translator or its download page:** Install a web browser, then try again.
- **The saved target language is not available in Offline Translator:** Choose another **Target language**.

## Global settings

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Translation settings with the Offline Translator notice, Automatically translate messages switched off, Target language and Install from GitHub." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Shown from version 2026.11.17 (where the install button said Install from GitHub; version 2026.12.18 uses Install Offline Translator). Select the image to enlarge.</figcaption></figure>

Open **Settings > Voice & language > Translate**. The screen repeats the privacy warning above. These are the device settings. Each profile can change them under **Settings > Account > Chat defaults**, and each chat in its **Chat settings**.

| Control | Effect |
|---|---|
| Automatically translate messages | Turns automatic translation on or off for every chat that doesn't set its own value. It starts off. |
| Target language | The language messages are translated into. It starts as your device language when Offline Translator supports it, and otherwise as English. Choosing a language from the list leaves its language pack uninstalled until you add it in Offline Translator. |
| Open Offline Translator | Opens Offline Translator, where you install and manage language packs. If it isn't installed, this control shows **Install Offline Translator** instead. |

Message **Translate** always works, whatever this setting says. Automatic translation runs only where the chat's effective setting is on.

## One chat

Open a chat's details, then **Chat settings**, and tap **Automatically translate messages** or **Target language** to set it for that chat. The choice is saved separately for each profile. Changes apply as soon as you make them.

- **Default** follows the profile's **Chat defaults**, which in turn follow the device setting. The value it would use is shown beside it.
- **On** or **Off**, or a chosen language, applies to this chat only.
- **Open Offline Translator** sits below these rows, or **Install Offline Translator** if it isn't installed.

Changing the mode doesn't change the target language. These settings store your choices only. Message text and translations are kept out of them.

[Android settings](/docs/settings/android)
