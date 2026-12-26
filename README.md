# Little Lemon (React Native)

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

Little Lemon is the mobile app of a fictional restaurant. Built with React Native, it runs on both iPhone and Android. It was first built as the final project of Meta's React Native course. The app is kept simple on purpose, so that the foundations of a React Native app are easy to follow. Also built for [web](https://github.com/A-bv/Capstone-react) ([live site](https://a-bv.github.io/Capstone-react/)) and [iOS](https://github.com/A-bv/Capstone-iOS).

<p align="center">
  <img src="docs/demo.gif" width="760" alt="Tour of the app on a phone, one screen at a time with a short caption: welcome, sign up, the menu, filtering by category, About Us and the profile">
</p>

## Features

- Browse the menu and filter it by category.
- Read the restaurant's story, opening hours and contact details.
- Sign up with just an email, or look around as a guest. The account stays on the phone: there is no password and no server.

## Architecture

The app follows a layered architecture (Presentation, Logic, Data):

- **Presentation:** UI elements that show the data and handle the user's actions.
- **Logic:** the rules that work out the result of an action.
  - e.g. `validateSignIn` returns an error message when the typed email does not match the saved account.
- **Data:** provides the data and receives what the user submits.

On the diagram, the Data layer is called Persistence. Navigation and Built-in content are two more layers.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router and the Layouts agree on how to present screens, the Layouts load the shared Assets, and the Router goes to each screen by its address. Screens reuse Components, keep values in Local state, take their look from Styling, check Rules, show Assets, and save and read through the Storage service, which reads and writes the Device store. Components also show Assets and take their look from Styling, and Styling reads Assets. There is no networking.">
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
| Styling | `LIBRARY` | [nativewind](https://www.npmjs.com/package/nativewind), [tailwindcss](https://www.npmjs.com/package/tailwindcss), with [react-native-reanimated](https://www.npmjs.com/package/react-native-reanimated), which nativewind requires, and [react-native-worklets](https://www.npmjs.com/package/react-native-worklets), which react-native-reanimated requires |
|  | `CONFIG` | `tailwind.config.js`, `metro.config.js` |
| Local state | `LIBRARY` | [react](https://www.npmjs.com/package/react) |
| Device store | `LIBRARY` | [@react-native-async-storage/async-storage](https://www.npmjs.com/package/@react-native-async-storage/async-storage) |
| Assets | `LIBRARY` | [expo-font](https://www.npmjs.com/package/expo-font) |
| React Native | `FRAMEWORK` | [react-native](https://www.npmjs.com/package/react-native) |
| Expo | `FRAMEWORK` | [expo](https://www.npmjs.com/package/expo) |
|  | `CONFIG` | `app.json` |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

- **Redux** sends every change through one shared store. Here each screen keeps its own state, so that store is not needed.
- **MVVM** moves screen logic into ViewModels. Here the screens hold little logic and the rules have their own file, so a ViewModel would have little to hold.
- **Clean Architecture** adds extra layers between the screens and the data. Here the data is one saved account and a menu that ships in the app, so these layers would have no work to do.
- **Feature folders** group the code by feature. Here there are three features, so grouping by kind of file is easier to follow.

</details>

### Workflow

- **Launch:** the Router opens the first screen, which asks the Storage service if an account is signed in.
  - e.g. `app/index.tsx` opens `/home` when an account is signed in.
- **Sign up:** the screen checks the typed email with a Rule, then saves the account through the Storage service.
- **Navigate:** a screen gives the Router an address.
  - e.g. `router.replace('/home')` after a sign-up.

### Navigation

- **Expo Router:** a screen's address comes from its file name.
  - e.g. `app/(tabs)/home.tsx` opens at `/home`.
- **Layouts:** each folder of screens has one.
  - e.g. `app/(tabs)/_layout.tsx` shows the main screens as tabs.

### Presentation

- **Components:** a piece that several screens show is written once.
  - e.g. `CustomButton`.
- **Styling:** NativeWind styles a UI element from the class names written on it.
  - e.g. `bg-primary-green` takes its color from `constants/colors.js`. The root layout loads the stylesheet, `global.css`, when the app starts.
- **Local state:** `useState` holds a screen's values while it is open.
  - e.g. the email being typed in `app/(auth)/sign-up.tsx`.

### Logic

- **Rules:** functions that take values and return an answer. They call no screen and no storage.
  - e.g. `utils/validation.ts`.

### Persistence

- **AsyncStorage:** holds the account and a mark that says the user is signed in.
- **Storage service:** the one file that calls AsyncStorage.
  - e.g. `utils/storage.ts`.

### Built-in content

- **Assets:** the pictures, the fonts, the colors and the menu ship in the app.
  - e.g. `constants/menu.ts` lists the dishes.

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
- **Parts:** other tests check one part alone, e.g. a rule, a component or the storage service.
- **Checks:** CI also lints and type-checks the code, checks the Expo setup and packages the app's code for iOS and Android.
- **Updates:** a separate weekly check reports when Expo has new versions to install, so a push never fails because of a new Expo release.
- **Run:** `npm test` for the tests; `npm run lint`, `npm run typecheck` and `npm run format:check` for the checks.

## Accessibility

**Grade: 1/3.** Some checks done, no full WCAG 2.1 AA review.

- **Works:** buttons, headings and photos have spoken names, form errors are read aloud, text grows up to twice its size, and the text colors have enough contrast.
- **To fix:** the app stays in portrait, and errors on the profile screen are not read aloud.
- **Not checked:** a screen reader on a phone, Reduce Motion and keyboard use.

## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
