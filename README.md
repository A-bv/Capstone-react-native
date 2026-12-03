# Little Lemon · Restaurant App

**Browse a Mediterranean restaurant's menu, read its story, and keep a profile on your phone.**

[![CI](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml/badge.svg)](https://github.com/A-bv/Capstone-react-native/actions/workflows/ci.yml)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![React Native 0.76](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react&logoColor=black)
![NativeWind](https://img.shields.io/badge/styling-NativeWind-38BDF8)
[![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

<p align="center">
  <img src="video/demo.gif" width="165" alt="Short recording of the app: onboarding, signing up, browsing the menu, and viewing the About Us and Profile screens">
  <a href="docs/screenshots/onboarding.png"><img src="docs/screenshots/onboarding.png" width="165" alt="Onboarding screen: a welcome illustration with “Welcome to Little Lemon! Fresh & Delicious”, a Continue with Email button and a guest Continue link"></a>
  <a href="docs/screenshots/menu.png"><img src="docs/screenshots/menu.png" width="165" alt="Home menu: the Little Lemon Chicago header with a food photo, delivery category chips, and dishes such as Greek Salad and Skewers with prices"></a>
  <a href="docs/screenshots/about.png"><img src="docs/screenshots/about.png" width="165" alt="About Us screen: opening hours, the restaurant description, contact details, and two team photos"></a>
  <a href="docs/screenshots/profile.png"><img src="docs/screenshots/profile.png" width="165" alt="Profile screen: a user avatar, name and email, an About Me section, and a logout action"></a>
</p>

A React Native app for iOS and Android, built with [Expo](https://expo.dev/) as the capstone project of Meta's React Native course. It runs entirely on the phone: no server, no online account, and nothing leaves the device.

## Features

- **Three ways in:** sign up, sign in, or continue as a guest.
- **Menu:** dishes as cards with photos, descriptions and prices.
- **About Us:** the restaurant's story, opening hours and contact details.
- **Profile:** your account, kept on the phone, with a logout that erases it.
- **Helpful forms:** errors appear under each field, and the password can be shown or hidden.
- **Remembers you:** the app opens on the menu when an account is saved, and on the welcome screen when it isn't.

## Try it

You need [Node.js](https://nodejs.org/) 18 or later.

```sh
git clone https://github.com/A-bv/Capstone-react-native.git
cd Capstone-react-native/little-lemon-react-native-app
npm install
npx expo start -c
```

Then press `i` for the iOS simulator or `a` for an Android emulator, or scan the QR code with the [Expo Go](https://expo.dev/go) app on your phone.

## How it's built

One block per layer, and an arrow from each part to the parts it uses, in the colour of that part's card. Click the diagram to enlarge it.

<p align="center">
  <a href="docs/architecture.svg"><img src="docs/architecture.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking."></a>
</p>

The choices behind it:

- **The folders are the navigation.** With Expo Router, every file under `app/` is a screen. `(auth)` groups the sign-in screens and `(tabs)` the tab bar, without changing their addresses.
- **One gate at startup.** `app/index.jsx` checks for a saved account and opens the menu or the welcome screen. Before that, `app/_layout.jsx` holds the splash screen until the fonts are loaded.
- **One door to saved data.** Only `utils/storage.js` touches AsyncStorage. It passes errors up, so each screen can tell the user what failed.
- **Rules live outside the screens.** `utils/validation.js` checks the sign-up form and returns the errors. It saves nothing, which makes it easy to test.
- **No password is ever stored.** With no server to check it against, sign-in only compares the typed email with the saved account.
- **Guests are welcome.** Profile shows the saved user, or a "Guest User" with a _Create account_ button, from the same code.

```
little-lemon-react-native-app/
├── app/            Screens (one file each) and navigation
│   ├── (auth)/     Sign in and sign up
│   └── (tabs)/     Home, About Us and Profile
├── components/     Reusable button, form field, header and photo row
├── constants/      Names for the images and icons
├── assets/         Images, icons and fonts
├── utils/          Storage and form validation
└── __tests__/      Tests for the account screens
```

The diagram is generated: after changing the app, edit the parts in [`docs/generate_architecture.py`](docs/generate_architecture.py) and run `python3 docs/generate_architecture.py`. [ARCHITECTURE.md](ARCHITECTURE.md) maps every part to its file.

## Tech stack

| Area | Technology | Version |
| --- | --- | --- |
| Framework | Expo SDK, React Native, React | 52, 0.76, 18.3 |
| Navigation | Expo Router | 4.0 |
| Styling | NativeWind, Tailwind CSS | 2.0, 3.3 |
| Local storage | AsyncStorage | 1.23 |
| Testing | Jest, React Native Testing Library | 29.7, 12.9 |

## Tests

```sh
npm test
```

Run it from `little-lemon-react-native-app/`. The 27 tests cover the sign-up, sign-in and logout screens, the form field and button, the validation rules and the storage code. None needs a device or a network, and GitHub Actions runs them on every push and pull request.

## Limits

This is a course demo, and it is honest about what it leaves out:

- Sign-in does not check the password, because nothing stores one.
- The menu is fixed, and its category chips are for display only.
- The account lives on one phone and is not synced anywhere.

## Author

Built and maintained by [A-bv](https://github.com/A-bv) · [LinkedIn](https://www.linkedin.com/in/bba4).

## License

MIT. See [LICENSE](LICENSE).
