# HE Passkey

Chrome extension for the Hochschule Esslingen login (Keycloak). After you enter your username and password, the login normally asks for a one-time code. This extension skips that page and opens the passkey prompt directly, so you only have to confirm in your passkey manager (e.g. Proton Pass).

## What it does

It runs only on `https://login.hs-esslingen.de/realms/*` and clicks through the steps you would otherwise click yourself:

1. One-time code page: "Try another way"
2. Method list: "Passkey"
3. "Sign in with passkey" (opens your passkey manager's popup)

Each step runs at most once per 30 seconds, so switching back to the one-time code manually or a failed passkey does not cause a redirect loop. No data is read, stored or sent anywhere, and no extra permissions are requested.

## Install

1. Open the [latest release](https://github.com/MCmoderSD/he-passkey/releases/latest) and download `he-passkey.zip` from **Assets**
   (direct link: [he-passkey.zip](https://github.com/MCmoderSD/he-passkey/releases/latest/download/he-passkey.zip)).
2. Extract the ZIP into a folder you want to keep. Chrome loads the extension from there, so do not delete it afterwards.
3. Open `chrome://extensions` and enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder.

Older versions are listed on the [releases page](https://github.com/MCmoderSD/he-passkey/releases). Each release shows SHA256 and other checksums so you can verify the download.

### Update

Download the newest ZIP, replace the contents of your extension folder with it and click the reload icon of the extension on `chrome://extensions`.

### Build from source

Clone this repository and load the folder with **Load unpacked**. There is no build step.

## Limitations

- Tested only against a replica of the standard Keycloak pages, not against the live login. If the university changes its theme, the element selectors in `content.js` may need updating.
- Chromium-based browsers only (not tested in Firefox).
- You need a passkey registered for your account.

## Disclaimer

This is an unofficial project and not affiliated with Hochschule Esslingen. The logo in `icons/` belongs to Hochschule Esslingen and is not covered by the MIT license.

## License

[MIT](LICENSE) for the code.