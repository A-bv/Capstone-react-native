# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native 0.76](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

<p align="center">
  <img src="video/demo.gif" width="760" alt="Tour of the app on a phone, one screen at a time with a short caption: welcome, sign up, the menu, filtering by category, About Us and the profile">
</p>

<p align="center">
  <a href="docs/design-mockup.pdf">Design mockup</a>: every screen, with the colours, fonts and components they share.
</p>

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native is a way to build one app that runs on both iPhone and Android.

## What you can do

- Create an account with your email, or look around as a guest.
- Browse the menu by category, and read the restaurant's story, opening hours and contact details.
- Keep your data private: the account stays on your phone, nothing is sent online, and logging out erases it.

## How it's built

Each part of the app has one job, so a problem is easy to find and a change is easy to make. If accounts stop saving, the problem can only be in the one file that saves them, not somewhere across the screens. And a part that works on its own can be tested on its own, without launching the whole app.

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
