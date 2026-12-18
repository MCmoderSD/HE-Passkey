# HE Passkey

Chrome extension for the Hochschule Esslingen login (Keycloak). After you enter your username and password, the login normally asks for a one-time code. This extension skips that page and opens the passkey prompt directly, so you only have to confirm in your passkey manager (e.g. Proton Pass).

## What it does

It runs only on `https://login.hs-esslingen.de/realms/*` and clicks through the steps you would otherwise click yourself:

1. One-time code page: "Try another way"
2. Method list: "Passkey"
3. "Sign in with passkey" (opens your passkey manager's popup)

Each step runs at most once per 30 seconds, so switching back to the one-time code manually or a failed passkey does not cause a redirect loop. No data is read, stored or sent anywhere, and no extra permissions are requested.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select this folder.

## Limitations

- Tested only against a replica of the standard Keycloak pages, not against the live login. If the university changes its theme, the element selectors in `content.js` may need updating.
- Chromium-based browsers only (not tested in Firefox).
- You need a passkey registered for your account.

## Disclaimer

This is an unofficial project and not affiliated with Hochschule Esslingen. The logo in `icons/` belongs to Hochschule Esslingen and is not covered by the MIT license.

## License

[MIT](LICENSE) for the code.