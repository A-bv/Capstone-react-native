# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

Little Lemon is the mobile app of a fictional restaurant. Built with React Native, it runs on both iPhone and Android. It was first built as the final project of Meta's React Native course. The app is kept simple on purpose, so that the foundations of a React Native app are easy to follow.

<p align="center">
  <img src="docs/demo.gif" width="760" alt="Tour of the app on a phone, one screen at a time with a short caption: welcome, sign up, the menu, filtering by category, About Us and the profile">
</p>

## Features

- Browse the menu and filter it by category.
- Read the restaurant's story, opening hours and contact details.
- Sign up with just an email, or look around as a guest. The account stays on the phone: there is no password and no server.
- Also available as a [website](https://github.com/A-bv/Capstone-react) ([live site](https://a-bv.github.io/Capstone-react/)) and an [iPhone app](https://github.com/A-bv/Capstone-iOS).

## Architecture

The app follows a layered architecture. The code has five layers:

- **Navigation** picks which screen is shown: the Router opens a screen from its address, and Layouts say how each group of screens is presented.
- **Presentation** is what the user sees: Screens, the Components they reuse, their Styling and the Local state they keep while open.
- **Logic** holds the Rules, which check or decide one thing for a screen.
- **Persistence** saves data on the phone: the Storage service reads and writes the Device store.
- **Built-in content** is what ships in the app: the Assets, i.e. pictures, fonts and data.

There is no networking: the data stays on the phone. The Rules, the Storage service and the Components are each tested alone.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router and the Layouts agree on how to present screens, the Layouts load the shared Assets, and the Router goes to each screen by its address. Screens reuse Components, keep values in Local state, take their style from Styling, check Rules, show Assets, and save and read through the Storage service, which reads and writes the Device store. Components also show Assets and use Styling, and Styling reads Assets. There is no networking.">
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
| Layouts | `LIBRARY` | [expo-status-bar](https://www.npmjs.com/package/expo-status-bar) |
| Screens | `LIBRARY` | [react-native-safe-area-context](https://www.npmjs.com/package/react-native-safe-area-context), [@expo/vector-icons](https://www.npmjs.com/package/@expo/vector-icons) |
| Styling | `LIBRARY` | [nativewind](https://www.npmjs.com/package/nativewind), [tailwindcss](https://www.npmjs.com/package/tailwindcss) |
|  | `CONFIG` | `tailwind.config.js` |
| Local state | `LIBRARY` | [react](https://www.npmjs.com/package/react) |
| Device store | `LIBRARY` | [@react-native-async-storage/async-storage](https://www.npmjs.com/package/@react-native-async-storage/async-storage) |
| Assets | `LIBRARY` | [expo-font](https://www.npmjs.com/package/expo-font) |
| React Native | `FRAMEWORK` | [react-native](https://www.npmjs.com/package/react-native) |
| Expo | `FRAMEWORK` | [expo](https://www.npmjs.com/package/expo) |
|  | `CONFIG` | `app.json` |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

Why not another architecture:

- **Redux** shares state between many screens. Here no screen shares live state with another.
- **MVVM** moves screen logic into view models. Here the screens hold little logic, and the rules have their own file.
- **Clean Architecture** adds stricter layers between screens and data. Here there is one data source, so the extra layers would stay empty.
- **Feature folders** group the code by feature. Here there are three features, so grouping by kind of file is easier to follow.

</details>

### Workflow

1. **Launch.** The app starts at the *Router*, which opens the screens.
   - e.g. `app/index.tsx` opens `/home` when an account is signed in.
2. **Presentation.** Before opening a screen, the Router reads the *Layout* of its folder, which says how those screens are presented.
   - e.g. `app/(tabs)/_layout.tsx` shows the main screens as tabs.
3. **Display.** The Router opens a *Screen*, which uses *Components*, *Styling* and *Assets*.
   - e.g. `CustomButton`, a colour from `constants/colors.js` and a picture from `assets/images/`.
4. **Action.** While you use the screen, it keeps temporary values in *Local state* and checks them with a *Rule*.
   - e.g. the email being typed, checked by `utils/validation.ts`.
5. **Saving.** To keep or read data, the screen asks the *Storage service*, which writes and reads it in the *Device store*.
   - e.g. an account (`utils/storage.ts`).
6. **Next screen.** The screen gives the Router an address, and the flow starts again at step 2.
   - e.g. `/home`.

## Build & run

Requires an LTS release of [Node.js](https://nodejs.org/), 22.13 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator or `a` for an Android emulator. On a phone, scan the QR code with the [Expo Go](https://expo.dev/go) app.

## Tests

- **When:** the tests and code checks run on every push to main and every pull request.
- **Screens:** tests use the app like a person would, e.g. sign up, filter the menu, sign out.
- **Navigation:** tests run the real router, e.g. from the welcome screen to Sign in and back.
- **Parts:** other tests check one part alone, e.g. a rule or the storage service.
- **Checks:** CI also lints and type-checks the code, checks the Expo setup and packages the app's code for iOS and Android.
- **Updates:** a separate weekly check reports when Expo has new versions to install, so a push never fails because of a new Expo release.
- **Run:** `npm test` for the tests; `npm run lint`, `npm run typecheck` and `npm run format:check` for the checks.
<details>
<summary><b>Tools</b></summary>

| Use | Kind | Name |
| --- | --- | --- |
| Tests | `FRAMEWORK` | [jest](https://www.npmjs.com/package/jest), [jest-expo](https://www.npmjs.com/package/jest-expo) |
|  | `LIBRARY` | [@testing-library/react-native](https://www.npmjs.com/package/@testing-library/react-native), [test-renderer](https://www.npmjs.com/package/test-renderer) |
| Code checks | `TOOL` | [typescript](https://www.npmjs.com/package/typescript), [eslint](https://www.npmjs.com/package/eslint), [prettier](https://www.npmjs.com/package/prettier), [expo-doctor](https://www.npmjs.com/package/expo-doctor) |
|  | `CONFIG` | `tsconfig.json`, `eslint.config.js` with [eslint-config-expo](https://www.npmjs.com/package/eslint-config-expo), `.prettierrc` |
| Compiling | `TOOL` | [@babel/core](https://www.npmjs.com/package/@babel/core) |
|  | `CONFIG` | `babel.config.js` |

</details>


## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
