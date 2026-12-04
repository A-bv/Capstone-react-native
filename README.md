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

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native is a way to build one app that runs on both iPhone and Android.

## What you can do

- Create an account with your email, or look around as a guest.
- Browse the menu by category, and read the restaurant's story, opening hours and contact details.
- Keep your data private: the account stays on your phone, nothing is sent online, and logging out erases it.

## How it's built

The app is modular: each job has its own file or folder. If accounts stop saving, the fault can only be in the one file that saves them, and that file can be tested alone, without launching the app.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.svg">
    <img src="docs/architecture-light.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking.">
  </picture>
</p>

**How screens change:** every file in the `app/` folder is a screen, and its file name is its address: `sign-up.jsx` is `/sign-up`. At launch the *Router* opens `/`, which is the *Startup gate*. The gate sends you to `/home` if an account is saved and shows the welcome screen if not. After that, a screen changes only when a button, link or tab gives the router an address.

<details>
<summary><b>What each arrow is for</b></summary>

| Arrow | Why |
| --- | --- |
| **At launch** | |
| Router ↔ Layouts | A layout tells the router how to show its group of screens: as pages (sign-in, sign-up) or as tabs (menu, About Us, Profile). |
| Layouts → Assets | Load the two fonts and the tab icons. |
| Router ↔ Startup gate | The router opens the gate first. If an account is saved, the gate asks the router to open the menu screen instead. |
| Startup gate → Storage service | Ask whether an account is saved. |
| Startup gate → Local state | Remember whether the answer has arrived, and show nothing until it has. |
| Startup gate → Screens | Show the welcome screen when no account is saved. |
| **Showing a screen** | |
| Router ↔ Screens | The router shows the screen at the address it is given. A tap on a screen gives the router the next address. |
| Screens → Components | Reuse the same button, form field, header and photo row. |
| Screens, Components → Styling | Set colours, fonts and spacing with short style codes. |
| Screens, Components → Assets | Display the photos, the logo and the icons. |
| **Reacting to you** | |
| Screens → Local state | Remember what you type and the category you picked, while the screen is open. |
| Screens → Validation | Check the name and email before creating the account. |
| **Saving** | |
| Screens → Storage service | Save the account at sign-up, read it at sign-in and on the profile, delete it at logout. |
| Storage service → Device store | Write the name and email on the phone, so they are still there after the app closes. |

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
