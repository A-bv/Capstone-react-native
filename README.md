# Little Lemon (React Native)

**An iPhone and Android app that helps you discover a restaurant, from its menu to its story.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

First built as the final project of Meta's React Native course, and kept simple so the code is easy to follow. Also built for [web](https://github.com/A-bv/Capstone-react) ([live site](https://a-bv.github.io/Capstone-react/)) and [iOS](https://github.com/A-bv/Capstone-iOS).

<p align="center">
  <img src="docs/demo.gif" width="760" alt="Tour of the app on a phone, one screen at a time with a short caption: welcome, sign up, the menu, filtering by category, About Us and the profile">
</p>

## Features

- **Menu:** browse the dishes and filter them by category.
- **Restaurant:** read its story, opening hours and contact details.
- **Profile:** sign up with just an email, or look around as a guest.

## Architecture

The app follows a layered architecture.

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Architecture diagram: the Router and the Layouts agree on how to present screens, the Layouts load the shared Assets, and the Router opens each screen by its address. Screens give the Router the next address, reuse Components, keep values in Local state, take their look from Styling, check Rules, show Assets, and save and read through the Storage service, which reads and writes the Device store. Components also show Assets, take their look from Styling and give the Router an address, and Styling reads Assets. There is no networking.">
    </picture>
  </a>
  <br>
  <sub>Full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

The three main layers are **Presentation** (what the user sees), **Logic** (the rules behind the screens) and **Persistence** (what is saved on the device).

<details>
<summary><b>Built with</b></summary>

| Part | Name | Used for | From |
| --- | --- | --- | --- |
| Layouts | [expo-status-bar](https://www.npmjs.com/package/expo-status-bar) | the color of the clock and the battery | Expo |
| Screens | [react-native-safe-area-context](https://www.npmjs.com/package/react-native-safe-area-context) | keeping the content clear of the notch | App & Flow |
| Screens | [@expo/vector-icons](https://www.npmjs.com/package/@expo/vector-icons) | icons, e.g. the back arrow | Expo |
| Styling | [NativeWind](https://www.npmjs.com/package/nativewind) | styling the screens with class names | Community |
| Styling | [Tailwind CSS](https://www.npmjs.com/package/tailwindcss) | the class names NativeWind uses | Tailwind Labs |
| Styling | [react-native-reanimated](https://www.npmjs.com/package/react-native-reanimated) and [react-native-worklets](https://www.npmjs.com/package/react-native-worklets) | required by NativeWind | Software Mansion |
| Assets | [expo-font](https://www.npmjs.com/package/expo-font) | loading the app's fonts | Expo |

</details>

<details>
<summary><b>Architecture alternatives</b></summary>

- **MVVM:** moves the logic behind each screen into a ViewModel, but these screens are simple enough to keep their own.
- **Redux:** one store for the whole app, but the screens have almost nothing to share.
- **Clean Architecture:** an extra layer between the screens and the data, which would mostly pass calls along.
- **Feature folders:** the code grouped by feature, which helps once an app has many of them.

</details>

<details>
<summary><b>Example workflow: creating an account</b></summary>

1. The user taps "Sign up". The **Router** opens the **Screen**.
2. The user types an email. The **Screen** keeps it in **Local state**.
3. The user taps "Create account". A **Rule** checks the email.
4. The **Screen** gives the account to the **Storage service**.
5. The **Storage service** saves it in the **Device store**.
6. The **Screen** gives the **Router** the address of the menu, which opens.

</details>

## Technical choices

### Cross-platform

The same code makes the iPhone app and the Android app.

- **How:** React Native draws the screens with each phone's own building blocks, e.g. its text fields.
- **Why:** a change made once reaches both phones.

### File-based navigation

A screen's address comes from the name of its file.

- **How:** Expo Router reads the `app` folder, e.g. `app/(tabs)/home.tsx` opens at `/home`.
- **Why:** a new screen only needs a new file, and a link can open it directly.

### Screens

- **`useState`:** a screen redraws when one of its values changes, e.g. the category picked on the menu.
- **NativeWind:** short class names set the look of an element, e.g. `text-white` makes its text white.

### Separate rules

A rule is a function that takes values and returns an answer.

- **How:** the screen asks the rule, e.g. whether the typed email matches the saved account.
- **Why:** tests can check a rule without opening a screen.

### TypeScript

The code says what kind of value it expects.

- **How:** the compiler checks the code, e.g. a dish can't have an unknown category.
- **Why:** a mistake shows up while coding, not on the phone.

## Tests

- **Screen tests (Jest, React Native Testing Library):** use the app like a person would, e.g. sign up, filter the menu, sign out.
- **Navigation tests:** go from one screen to another with the real router.
- **Unit tests:** check one part alone, e.g. a rule or a component.
- **CI:** GitHub Actions runs the tests and the code checks, and packages the app's code for both phones, on every push to main.

## What's real and what isn't

- **Restaurant:** fictional, with its dishes, address and opening hours.
- **Account:** an email saved on the phone. There is no password and no server, so you can sign up with any valid-looking email.

## Accessibility

**Grade: 2/3.** Every WCAG 2.1 AA criterion reviewed on December 27, 2026, two still open.

**To reach 3/3:** let a keyboard scroll the pages, let the app rotate, then try it on Android and with a screen reader.

## Build & run

Requires an LTS release of [Node.js](https://nodejs.org/), 22.13 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Press `i` for the iOS simulator or `a` for an Android emulator. On a phone, scan the QR code with the [Expo Go](https://expo.dev/go) app.

Run `npm test` for the tests, and `npm run lint`, `npm run typecheck` and `npm run format:check` for the code checks.

## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
