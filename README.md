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

Little Lemon is the mobile app of a fictional restaurant. It is written cross-platform with React Native to run on both iPhone and Android. It was first built as the final project of Meta's React Native course.

## Features

- Sign up or sign in with just your email, or browse as a guest.
- Filter the menu by category.
- Read the restaurant's story and information.
- Your account stays on your phone. Logging out erases it.

## Architecture

The app follows a layered architecture: it is split into responsibilities, and each one can be tested alone.

<p align="center">
  <a href="docs/architecture-light.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, rules and bundled assets. There is no networking.">
    </picture>
  </a>
</p>

<p align="center">
  <sub>Open full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

<details>
<summary><b>Vocabulary</b></summary>

- `FILE`: the app's own code.
- `LIBRARY`: a tool written by others that the app uses for one job. The app calls it.
- `FRAMEWORK`: what the app is built on, written by others. It sets how the app is written, and it calls the app's code.
- `CONFIG`: a file of settings. A tool reads it to know how to work.

</details>

### Workflow

1. **Launch.** The app starts at the *Router*, whose job is to open screens.
2. **Presentation.** Before opening a screen, the router reads the *Layout* of the folder that screen is in. A layout says how the screens of its folder are presented, e.g. as tabs.
3. **Display.** The router opens the first *Screen*. The screen builds what you see from *Components*, e.g. a button, *Styling*, e.g. a colour, and *Assets*, e.g. a picture.
4. **Interaction.** While you use the screen, it keeps temporary values in *Local state*, e.g. the text being typed. Before acting on them, the screen asks a *Rule*, e.g. whether an email is valid.
5. **Saving.** To keep data, the screen asks the *Storage service*, which writes it in the *Device store*, e.g. an account.
6. **Next screen.** To move on, the screen gives the router an address, e.g. `/home`, and the story continues at step 2.

<details>
<summary><b>Arrows</b></summary>

| Arrow | Why |
| --- | --- |
| **Launch and presentation** | |
| Router ↔ Layouts | • **The router** reads each layout to know how to present the screens of that folder.<br>• **Each layout** answers with one of the router's ways to present screens. |
| Layouts → Assets | • **The layouts** load what all screens share, e.g. fonts. |
| Router ↔ Screens | • **The router** opens the screen whose file matches the address, e.g. `app/sign-up.jsx` for `/sign-up`.<br>• **A screen** gives the router the next address. |
| **Display** | |
| Screens → Components | • **Screens** are built from shared pieces. |
| Screens, Components → Styling | • **Both** set colours, fonts and spacing with short codes, e.g. `bg-primary-green`. |
| Styling → Assets | • **The styling** reads the colours kept in the assets, so each colour is defined once. |
| Screens, Components → Assets | • **Both** show the pictures, icons and data kept in the assets. |
| **Interaction** | |
| Screens → Local state | • **Screens** keep temporary values in local state. |
| Screens → Rules | • **A screen** asks a rule to check or decide something before acting. |
| **Saving** | |
| Screens → Storage service | • **Screens** ask for data to be saved, read or deleted. No screen touches saved data itself. |
| Storage service → Device store | • **The storage service** writes the data on the phone, so it is still there after the app closes. |

</details>

### Why layered

It is the simplest architecture that still lets each responsibility be tested alone. The others add something this app does not need:

| Alternative | Why not here |
| --- | --- |
| Flux / Redux: one store for the state of the whole app | No screen shares live state with another. |
| MVVM: a view model per screen | The screens hold little logic, and the rules already have their own files. |
| Clean architecture: stricter layers | With one data source and one developer, the extra layers would stay empty. |
| Feature folders: code grouped by feature | The app has three features. |

## Testing

- 30+ automated tests run on every change.
- Screen tests use the app like a person would, e.g. sign up, filter the menu, log out.
- Other tests check one part alone, e.g. a rule or the storage service.
- The CI badge at the top shows whether they pass.
- Run them with `npm test`.

## Getting started

For developers. Requires [Node.js](https://nodejs.org/) 18 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator, `a` for an Android emulator, or scan the QR code with [Expo Go](https://expo.dev/go).

## Author

[A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4) · [MIT license](LICENSE)
