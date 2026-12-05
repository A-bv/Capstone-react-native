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

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native builds one app for both iPhone and Android.

## What you can do

- Sign up with your email, or look around as a guest. There is no password: to sign in, type the email saved on this phone.
- Browse the menu by category, and read the restaurant's story, hours and contact details.
- Keep your data private: the account stays on your phone, and logging out erases it.

## How it's built

The app follows a layered architecture: it is split into responsibilities, and each one can be tested alone.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
    <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, rules and bundled assets. There is no networking.">
  </picture>
</p>

**What the tags mean**

- `FILE`: code written for this app.
- `LIBRARY`: code made by others, which the app calls when it needs it.
- `FRAMEWORK`: code made by others, which runs the app and calls the app's code.
- `CONFIG`: a settings file.

**How the parts work together**

- **At launch**, the *Router* reads the *Layouts* to know how screens are displayed, then opens the first screen.
- **To display itself**, a screen uses *Components*, *Styling* and *Assets*.
- **To remember a value**, a screen uses *Local state* for a moment, or asks the *Storage service* to save it in the *Device store*.
- **To check or decide something**, a screen asks a *Rule*.
- **To change screen**, a screen gives the *Router* an address, and the router opens the screen at that address.

<details>
<summary><b>What each arrow is for</b></summary>

| Arrow | Why |
| --- | --- |
| **At launch** | |
| Router ↔ Layouts | • **The router** reads each layout to know how to display the screens of that folder.<br>• **Each layout** answers with one of the router's ways to display screens, e.g. as stacked pages or as tabs. |
| Layouts → Assets | • **The layouts** load what all screens share, e.g. fonts and tab bar icons. |
| **Showing a screen** | |
| Router ↔ Screens | • **The router** opens the screen whose file matches the address, e.g. `app/sign-up.jsx` for `/sign-up`.<br>• **A screen** gives the router the next address, e.g. when you tap a link. |
| Screens → Components | • **Screens** are built from shared pieces, e.g. a button or a form field. |
| Screens, Components → Styling | • **Both** set colours, fonts and spacing with short codes, e.g. `bg-primary-green`. |
| Styling → Assets | • **The styling** reads the colours kept in the assets, so each colour is defined once. |
| Screens, Components → Assets | • **Both** show the pictures, icons and data kept in the assets, e.g. the dishes of a menu. |
| **Reacting to you** | |
| Screens → Local state | • **Screens** keep temporary values in local state, e.g. what you are typing. |
| Screens → Rules | • **A screen** asks a rule to check or decide something before acting, e.g. `utils/validation.js` checks an email. |
| **Saving** | |
| Screens → Storage service | • **Screens** ask for data to be saved, read or deleted, e.g. the first screen asks if an account is saved. No screen touches saved data itself. |
| Storage service → Device store | • **The storage service** writes the data on the phone, so it is still there after the app closes. |

</details>

## How it's checked

30+ automated tests use the app like a person would (sign up, sign in, filter the menu, log out) and check the result. They run on every change, and the CI badge at the top shows whether they pass.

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
