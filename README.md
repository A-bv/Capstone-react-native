# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on device.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native 0.76](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

The capstone project for Meta's React Native course: a restaurant app built with [Expo](https://expo.dev/), [Expo Router](https://docs.expo.dev/router/introduction/) and [NativeWind](https://www.nativewind.dev/).

> **Note:** this is a front-end demo with no server. The account stays on the device and the password is never stored, so sign-in only checks the email.

<p align="center">
  <a href="docs/screenshots/onboarding.png"><img src="docs/screenshots/onboarding.png" width="190" alt="Onboarding screen: a welcome illustration with “Welcome to Little Lemon! Fresh & Delicious”, a Continue with Email button and a guest Continue link"></a>
  <a href="docs/screenshots/menu.png"><img src="docs/screenshots/menu.png" width="190" alt="Home menu: the Little Lemon Chicago header with a food photo, delivery category chips, and dishes such as Greek Salad and Skewers with prices"></a>
  <a href="docs/screenshots/about.png"><img src="docs/screenshots/about.png" width="190" alt="About Us screen: opening hours, the restaurant description, contact details, and two team photos"></a>
  <a href="docs/screenshots/profile.png"><img src="docs/screenshots/profile.png" width="190" alt="Profile screen: a user avatar, name and email, an About Me section, and a logout action"></a>
</p>

<p align="center"><img src="video/demo.gif" alt="Short recording of the app: onboarding, signing up, browsing the menu, and viewing the About Us and Profile screens" width="240"></p>

## Features

- Onboard by signing up, logging in, or continuing as a guest.
- Browse the menu as cards with photos, descriptions and prices.
- Read the restaurant's story, hours and contact details on the About Us screen.
- Keep a profile on device, and log out to clear it.
- Get inline validation on the sign-up form, with a show/hide toggle on the password field.
- Open the app straight to Home when an account is already saved, or to Welcome when it isn't.

## Architecture

The app has no global state library and no custom native code. The diagram shows how it is built: one block per layer, and an arrow from each part to the parts it uses, in the colour of that part's card.

<p align="center">
  <a href="docs/architecture.svg"><img src="docs/architecture.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking."></a>
</p>

What the diagram leaves out:

- **Routes:** with Expo Router, every file under `app/` is a route. `(auth)` groups the onboarding stack and `(tabs)` the tab bar, without adding to the path. Screens move with `<Link>`, `router.push` and `Redirect`.
- **Startup:** `app/_layout.jsx` loads the fonts and holds the splash screen until they are ready, continuing if one fails. `app/index.jsx` then redirects to `/home` when an account is saved, and shows Welcome otherwise.
- **Account:** it is saved as JSON in AsyncStorage under the `user` key. The password is never stored, so sign-in only checks the typed email against the saved account, and logout removes it.
- **Guests:** Profile shows the saved user, or a "Guest User" with a _Create account_ action, from the same code.
- **Forms:** validation checks required fields, email format and a minimum password length, treating blank input as empty. `FormField` shows each error inline and can reveal a masked password.
- **Content:** the menu, opening hours and contact details are written in the screens. `constants/` names each image in `assets/`.

The diagram is generated: after changing the app, edit the parts in [`docs/generate_architecture.py`](docs/generate_architecture.py) and run `python3 docs/generate_architecture.py`.

## Tech stack

| Area | Technology | Version |
| --- | --- | --- |
| Framework | Expo SDK, React Native, React | 52, 0.76, 18.3 |
| Navigation | Expo Router | 4.0 |
| Styling | NativeWind, Tailwind CSS | 2.0, 3.3 |
| Local storage | AsyncStorage | 1.23 |
| Testing | Jest, React Native Testing Library | 29.7, 12.9 |

## Build & run

Requires Node.js 18 or later. The Expo CLI runs through `npx`, so no global install is needed.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Then press `i` for the iOS simulator or `a` for an Android emulator, or scan the QR code with the Expo Go app on a device.

## Tests

- **Jest + React Native Testing Library.** Run them from the `little-lemon-react-native-app/` directory with `npm test`.
- **Coverage:** the sign-up, sign-in and logout flows, `FormField`, `CustomButton`, the validation rules and the storage helpers, none of which need a device or network.
- **Continuous integration:** GitHub Actions runs `npm ci && npm test` on every push and pull request, and the CI badge at the top shows the latest result.

## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
