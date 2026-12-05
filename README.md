# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native 0.76](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

<p align="center">
  <img src="docs/demo.gif" width="760" alt="Tour of the app on a phone, one screen at a time with a short caption: welcome, sign up, the menu, filtering by category, About Us and the profile">
</p>

<p align="center">
  <a href="docs/design-mockup.pdf">Design mockup</a>: every screen, with the colours, fonts and components they share.
</p>

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native builds one app for both iPhone and Android.

## What you can do

- Sign up with your email, or look around as a guest.
- Browse the menu by category, and read the restaurant's story, hours and contact details.
- Keep your data private: the account stays on your phone, and logging out erases it.

## How it's built

The app is split into responsibilities, and each one can be tested alone.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.svg">
    <img src="docs/architecture-light.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, input validation and bundled assets. There is no networking.">
  </picture>
</p>

**How screens change**

- **A screen is a `.jsx` file** in `app/`, and the file name is its address, e.g. `sign-up.jsx` is `/sign-up`.
- **At launch**, the *Router* opens the *Startup gate*, and the gate picks the first screen, e.g. `home.jsx` if an account is saved.
- **After launch**, the router opens a screen each time it is given an address, e.g. by a link, a tab or a button.

<details>
<summary><b>What each arrow is for</b></summary>

| Arrow | Why |
| --- | --- |
| **At launch** | |
| Router ↔ Layouts | • **The router** shows each group of screens the way its layout says.<br>• **Each layout** picks that way from the router's options, e.g. pages or tabs. |
| Layouts → Assets | • **The layouts** load what all screens share, e.g. fonts and tab bar icons. |
| Router ↔ Startup gate | • **The router** opens the gate first.<br>• **The gate** can ask the router for another screen, e.g. `home.jsx`. |
| Startup gate → Storage service | • **The gate** asks what is saved, to decide where the app starts, e.g. whether an account exists. |
| Startup gate → Local state | • **The gate** keeps the answer there, and shows nothing while waiting. |
| Startup gate → Screens | • **The gate** can also show the first screen itself, e.g. `welcome.jsx`. |
| **Showing a screen** | |
| Router ↔ Screens | • **The router** shows the screen at the address it is given.<br>• **A screen** gives the router the next address, e.g. when you tap a link. |
| Screens → Components | • **Screens** are built from shared pieces, e.g. a button or a form field. |
| Screens, Components → Styling | • **Both** set colours, fonts and spacing with short codes, e.g. `bg-primary-green`. |
| Styling → Assets | • **The styling** takes its colours from there, so each colour is defined once. |
| Screens, Components → Assets | • **Both** show the pictures, icons and data stored there, e.g. the dishes of a menu. |
| **Reacting to you** | |
| Screens → Local state | • **Screens** keep temporary values there, e.g. what you are typing. |
| Screens → Validation | • **A screen** asks if what you typed is valid before using it, e.g. an email. |
| **Saving** | |
| Screens → Storage service | • **Screens** ask for data to be saved, read or deleted, e.g. an account. No screen touches saved data itself. |
| Storage service → Device store | • **The storage service** writes the data on the phone, so it is still there after the app closes. |

</details>

## How it's checked

33 automated tests use the app like a person would (sign up, sign in, filter the menu, log out) and check the result. They run on every change, and the CI badge at the top shows whether they pass.

## Run it yourself

For developers. Requires [Node.js](https://nodejs.org/) 18 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator, `a` for an Android emulator, or scan the QR code with [Expo Go](https://expo.dev/go). Run the tests with `npm test`.

## Key things to remember

When changing the app:

- **A new screen** is a new file in `app/`.
- **Anything saved** goes through `utils/storage.js`, never straight from a screen.
- **A rule behind a screen** goes in its own file in `utils/`, not in the screen, e.g. input checks in `utils/validation.js`.

## Author

[A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4) · [MIT license](LICENSE)
