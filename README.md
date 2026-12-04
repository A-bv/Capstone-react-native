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

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native is a way to build one app that runs on both iPhone and Android.

## What you can do

- Create an account and sign in with your email, or just look around as a guest.
- Browse the menu, and filter it by category.
- Read the restaurant's story, opening hours and contact details.
- See your profile, and log out to erase it from the phone.
- Keep your data private: the account stays on your phone, and nothing is sent online.

## How it's built

Each part of the app does one thing, and that pays off when something breaks or needs to change. If accounts stop saving, the problem can only be in the one file that saves them, not somewhere across the screens. And a part that works on its own can be tested on its own, without launching the whole app.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.svg">
    <img src="docs/architecture-light.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking.">
  </picture>
</p>

**Where it starts:** at the *Router*, marked START. It runs the *Startup gate* once, at launch, to choose the first screen. After that your taps choose: every button, link and tab asks the router for the next screen.

**How to read the arrows:** an arrow goes from a part to a part it needs, in the colour of the card it starts from. An arrow with two heads means both parts need each other.

<details>
<summary><b>What each arrow is for</b></summary>

| Arrow | Why |
| --- | --- |
| **At launch** | |
| Router ↔ Layouts | Group the screens into pages and tabs |
| Layouts → Assets | Fonts and tab icons |
| Router ↔ Startup gate | Choose the first screen |
| Startup gate → Storage service | Is an account saved? |
| Startup gate → Local state | Wait for the answer |
| Startup gate → Screens | Show the welcome screen |
| **Showing a screen** | |
| Router ↔ Screens | Display a screen, move to another |
| Screens → Components | Shared button, field, header, photos |
| Screens, Components → Styling | Colours, fonts, spacing |
| Screens, Components → Assets | Photos and icons |
| **Reacting to you** | |
| Screens → Local state | What you type or select |
| Screens → Validation | Check the sign-up form |
| **Saving** | |
| Screens → Storage service | Save, read, delete the account |
| Storage service → Device store | Write it on the phone |

</details>

## How it's checked

The app comes with 28 automated tests: small programs that use it like a person would (signing up, signing in, filtering the menu, logging out) and check the result. They run on every change, and the CI badge at the top shows whether they pass.

## Run it yourself

For developers. Requires [Node.js](https://nodejs.org/) 18 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator, `a` for an Android emulator, or scan the QR code with [Expo Go](https://expo.dev/go). Run the tests with `npm test`.

## Author

[A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4) · [MIT license](LICENSE)
