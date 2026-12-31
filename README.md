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

This is a demo: the restaurant is fictional, and an account is only an email saved on the phone.

## Architecture

<p align="center">
  <a href="docs/architecture-dark.png">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-dark.png">
      <img src="docs/architecture-light.png" width="100%" alt="Layered architecture diagram: the Router and the Layouts agree on how to present screens, the Layouts load the shared Assets, and the Router opens each screen by its address. Screens give the Router the next address, reuse Components, keep values in Local state, take their look from Styling, check Rules, show Assets, and save and read through the Storage service, which reads and writes the Device store. Components also show Assets, take their look from Styling and give the Router an address, and Styling reads Assets. There is no networking.">
    </picture>
  </a>
  <br>
  <sub>Full size: <a href="docs/architecture-light.png">light</a> · <a href="docs/architecture-dark.png">dark</a></sub>
</p>

<details>
<summary><b>Built with</b></summary>

**Library:** ready-made code the app uses.

<table>
  <tr><th>From</th><th>Kind</th><th>Part</th><th>Name</th><th>Used for</th></tr>
  <tr>
    <th rowspan="3">Expo</th>
    <td rowspan="3"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/tags/library-dark.svg"><img src="docs/tags/library-light.svg" alt="Library"></picture></td>
    <td>Layouts</td>
    <td><a href="https://www.npmjs.com/package/expo-status-bar">expo-status-bar</a></td>
    <td>Sets the color of the clock and the battery.</td>
  </tr>
  <tr>
    <td>Screens, Components</td>
    <td><a href="https://www.npmjs.com/package/@expo/vector-icons">@expo/vector-icons</a></td>
    <td>Provides the icons, e.g. the back arrow.</td>
  </tr>
  <tr>
    <td>Assets</td>
    <td><a href="https://www.npmjs.com/package/expo-font">expo-font</a></td>
    <td>Loads the app's fonts.</td>
  </tr>
  <tr>
    <th>App &amp; Flow</th>
    <td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/tags/library-dark.svg"><img src="docs/tags/library-light.svg" alt="Library"></picture></td>
    <td>Screens</td>
    <td><a href="https://www.npmjs.com/package/react-native-safe-area-context">react-native-safe-area-context</a></td>
    <td>Keeps the content clear of the notch.</td>
  </tr>
  <tr>
    <th>Community</th>
    <td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/tags/library-dark.svg"><img src="docs/tags/library-light.svg" alt="Library"></picture></td>
    <td>Styling</td>
    <td><a href="https://www.npmjs.com/package/nativewind">NativeWind</a></td>
    <td>Styles the screens with class names.</td>
  </tr>
  <tr>
    <th>Tailwind Labs</th>
    <td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/tags/library-dark.svg"><img src="docs/tags/library-light.svg" alt="Library"></picture></td>
    <td>Styling</td>
    <td><a href="https://www.npmjs.com/package/tailwindcss">Tailwind CSS</a></td>
    <td>Defines the class names NativeWind uses.</td>
  </tr>
  <tr>
    <th rowspan="2">Software Mansion</th>
    <td rowspan="2"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/tags/library-dark.svg"><img src="docs/tags/library-light.svg" alt="Library"></picture></td>
    <td rowspan="2">Styling</td>
    <td><a href="https://www.npmjs.com/package/react-native-reanimated">react-native-reanimated</a></td>
    <td>Needed by NativeWind.</td>
  </tr>
  <tr>
    <td><a href="https://www.npmjs.com/package/react-native-worklets">react-native-worklets</a></td>
    <td>Needed by react-native-reanimated.</td>
  </tr>
</table>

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

### Signing out keeps the account

The account and the fact of being signed in are saved separately.

- **How:** the **Storage service** saves the account, and a mark that says the user is signed in. Signing out removes only the mark.
- **Why:** the same email can sign in again later.

## Tests

- **Screen tests (Jest, React Native Testing Library):** use the app like a person would, e.g. sign up, filter the menu, sign out.
- **Navigation tests:** go from one screen to another with the real router.
- **Unit tests:** check one part alone, e.g. a rule or a component.
- **CI:** GitHub Actions runs the tests and the code checks, and packages the app's code for both phones, on every push to main.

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
