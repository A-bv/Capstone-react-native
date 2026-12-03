# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native 0.76](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

<p align="center">
  <img src="video/demo.gif" width="165" alt="Short recording of the app: onboarding, signing up, browsing the menu, and viewing the About Us and Profile screens">
  <a href="docs/screenshots/onboarding.png"><img src="docs/screenshots/onboarding.png" width="165" alt="Onboarding screen: a welcome illustration with “Welcome to Little Lemon! Fresh & Delicious”, a Continue with Email button and a guest Continue link"></a>
  <a href="docs/screenshots/menu.png"><img src="docs/screenshots/menu.png" width="165" alt="Home menu: the Little Lemon Chicago header with a food photo, delivery category chips, and dishes such as Greek Salad and Skewers with prices"></a>
  <a href="docs/screenshots/about.png"><img src="docs/screenshots/about.png" width="165" alt="About Us screen: opening hours, the restaurant description, contact details, and two team photos"></a>
  <a href="docs/screenshots/profile.png"><img src="docs/screenshots/profile.png" width="165" alt="Profile screen: a user avatar, name and email, an About Me section, and a logout action"></a>
</p>

A React Native app built with [Expo](https://expo.dev/), the capstone project of Meta's React Native course. It runs entirely on the phone, with no server.

## Features

- Sign up, sign in, or continue as a guest.
- Browse the menu, with photos, descriptions and prices.
- Read the restaurant's story, hours and contact details.
- Keep a profile on the phone, and log out to erase it.

## Try it

Requires [Node.js](https://nodejs.org/) 18 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator, `a` for an Android emulator, or scan the QR code with [Expo Go](https://expo.dev/go).

## How it's built

<p align="center">
  <a href="docs/architecture.svg"><img src="docs/architecture.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking."></a>
</p>

[ARCHITECTURE.md](ARCHITECTURE.md) maps every part to its file. The diagram is drawn by [`docs/generate_architecture.py`](docs/generate_architecture.py).

## Tests

Run `npm test` in `little-lemon-react-native-app/`. The 27 tests cover the account screens, the components, the form rules and the storage code. GitHub Actions runs them on every push.

## Limits

- Sign-in does not check the password, because nothing stores one.
- The menu is fixed, and its category chips are for display only.
- The account lives on one phone and is not synced.

## Author

[A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4) · [MIT license](LICENSE)
