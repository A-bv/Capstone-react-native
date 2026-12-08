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

Little Lemon is the mobile app of a fictional restaurant. It is written cross-platform with React Native to run on both iPhone and Android. It was first built as the final project of Meta's React Native course. The app is kept simple on purpose, so that the foundations of a React Native app are easy to follow.

## Features

Sign in or browse dishes as a guest · Filter the menu by category · Read the restaurant's story and information

## Architecture

The app follows a layered architecture, which splits the code into these responsibilities:

- **Navigation** picks which screen is shown: the Router opens a screen from its address, and Layouts say how each group of screens is presented.
- **Presentation** is what the user sees: Screens, the Components they reuse, their Styling and the Local state they keep while open.
- **Logic** holds the Rules, which check or decide one thing for a screen.
- **Persistence** saves data on the phone: the Storage service reads and writes the Device store.
- **Built-in content** is what ships in the app: the Assets, i.e. pictures, fonts and data.

There is no networking: the data stays on the phone. The responsibilities with logic can each be tested alone.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router and the Layouts agree on how to present screens, and the Router goes to each screen by its address. Screens reuse Components, keep values in Local state, take their style from Styling, check Rules, show Assets, and save and read through the Storage service, which reads and writes the Device store. Components also show Assets and use Styling, and Styling reads its colours from Assets. There is no networking.">
    </picture>
  </a>
  <br>
  <sub>Full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

<details>
<summary><b>Built with</b></summary>

| Role | Kind | Name |
| --- | --- | --- |
| Router | `FRAMEWORK` | [expo-router](https://www.npmjs.com/package/expo-router) |
| Router | `LIBRARY` | [react-native-screens](https://www.npmjs.com/package/react-native-screens), [expo-linking](https://www.npmjs.com/package/expo-linking), [expo-constants](https://www.npmjs.com/package/expo-constants) |
| Layouts | `LIBRARY` | [expo-status-bar](https://www.npmjs.com/package/expo-status-bar) |
| Screens | `LIBRARY` | [react-native-safe-area-context](https://www.npmjs.com/package/react-native-safe-area-context), [@expo/vector-icons](https://www.npmjs.com/package/@expo/vector-icons) |
| Styling | `LIBRARY` | [nativewind](https://www.npmjs.com/package/nativewind), [tailwindcss](https://www.npmjs.com/package/tailwindcss) |
| Styling | `CONFIG` | `tailwind.config.js` |
| Local state | `LIBRARY` | [react](https://www.npmjs.com/package/react) |
| Device store | `LIBRARY` | [@react-native-async-storage/async-storage](https://www.npmjs.com/package/@react-native-async-storage/async-storage) |
| Assets | `LIBRARY` | [expo-font](https://www.npmjs.com/package/expo-font), [expo-asset](https://www.npmjs.com/package/expo-asset) |
| Platform | `FRAMEWORK` | [expo](https://www.npmjs.com/package/expo), [react-native](https://www.npmjs.com/package/react-native) |
| Tests | `FRAMEWORK` | [jest](https://www.npmjs.com/package/jest), with [jest-expo](https://www.npmjs.com/package/jest-expo) |
| Tests | `LIBRARY` | [@testing-library/react-native](https://www.npmjs.com/package/@testing-library/react-native), [react-test-renderer](https://www.npmjs.com/package/react-test-renderer) |
| Tooling | `TOOL` | [@babel/core](https://www.npmjs.com/package/@babel/core), [prettier](https://www.npmjs.com/package/prettier) |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

Each common alternative in React Native solves a problem this app does not have:

- **Redux** shares state between many screens. Here no screen shares live state with another.
- **MVVM** moves heavy screen logic into view models. Here the screens hold little logic, and the rules already have their own files.
- **Clean Architecture** adds stricter layers between screens and data. Here there is one data source, so the extra layers would stay empty.
- **Feature folders** group the code by feature. Here there are three features, so grouping by kind of file is easier to follow.

</details>

### Workflow

1. **Launch.** The app starts at the *Router*, whose job is to open screens.
2. **Presentation.** Before opening a screen, the router reads the *Layout* in the same folder. A layout is a file that says how the screens of its folder are presented, e.g. as tabs.
3. **Display.** The router opens the first *Screen*. The screen builds what you see from *Components*, *Styling* and *Assets*, e.g. a button, a colour and a picture.
4. **Interaction.** While you use the screen, it keeps temporary values in *Local state*, e.g. the text being typed. Before acting on them, the screen asks a *Rule* (`utils/validation.js`), e.g. whether an email is valid.
5. **Saving.** To keep data, the screen asks the *Storage service* (`utils/storage.js`), which writes it in the *Device store*, e.g. an account.
6. **Next screen.** To move on, the screen gives the router an address, e.g. `/home`, and the story continues at step 2.

## Testing

- 30+ automated tests run on every change.
- Screen tests use the app like a person would, e.g. sign up, filter the menu, sign out.
- Other tests check one part alone, e.g. a rule or the storage service.
- The CI badge at the top shows whether they pass.
- Run them with `npm test`.

## Getting started

For developers. Requires [Node.js](https://nodejs.org/) 20 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator or `a` for an Android emulator. To use a phone, note that Expo Go from the app stores only runs the latest Expo SDK, while this project uses SDK 52: on Android, install the SDK 52 build from [expo.dev/go](https://expo.dev/go) and scan the QR code; on an iPhone, use the simulator instead.

## Author

[A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4) · [MIT license](LICENSE)
