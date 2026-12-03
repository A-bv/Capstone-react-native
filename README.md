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

A phone app for a fictional restaurant, built as the final project of Meta's React Native course. React Native is a way to build one app that runs on both iPhone and Android.

## What you can do

- Create an account, sign in, or just look around as a guest.
- Browse the menu, with photos, descriptions and prices.
- Read the restaurant's story, opening hours and contact details.
- See your profile, and log out to erase it from the phone.

## How it's built

Each part of the app does one thing, and that pays off when something breaks or needs to change. If accounts stop saving, the problem can only be in the one file that saves them, not somewhere across the screens. And a part that works on its own can be tested on its own, without launching the whole app.

<p align="center">
  <a href="docs/architecture.svg"><img src="docs/architecture.svg" width="100%" alt="Architecture diagram: Navigation and Presentation drive the app and use on-device storage, the sign-up validation and bundled assets. There is no networking."></a>
</p>

**Where it starts:** at the *Router*, marked START. From there you can follow everything the app does: the router loads the layouts, runs the startup gate, and the gate picks the first screen.

**How to read the arrows:** an arrow goes from a part to a part it needs, in the colour of the card it starts from. An arrow with two heads means both parts need each other.

<details>
<summary><b>What each arrow means, from the starting point</b></summary>

| Arrow | What it means |
| --- | --- |
| **1. At launch** | |
| Router ↔ Layouts | The router loads the layouts first. They group the screens into sign-in pages and tabs. |
| Layouts → Assets | The main layout loads the two fonts before anything is shown, and the tab bar takes its three icons. |
| Router ↔ Startup gate | The router then runs the gate, which sends the user to the menu or to the welcome screen. |
| Startup gate → Storage service | Asks for the saved account: found means a returning user, missing means a new one. |
| Startup gate → Local state | Shows nothing until the answer arrives, so the wrong screen never flashes. |
| Startup gate → Screens | Displays the welcome screen itself when there is no account. |
| **2. Showing a screen** | |
| Router ↔ Screens | The router displays the screen that was asked for. Buttons and links on a screen ask it for another. |
| Screens → Components | Pages are assembled from the shared button, form field, header and photo row. |
| Screens → Styling | The colours, fonts and spacing of each element come from short style codes. |
| Screens → Assets | Show the dish photos, the logo and the icons. |
| Components → Styling | Use the same style codes as the screens, so everything looks consistent. |
| Components → Assets | The form field shows the eye icon, and the photo row shows the team photos. |
| **3. Handling what you type** | |
| Screens → Local state | Hold what is typed in a form, the error to show, and whether something is loading. |
| Components → Local state | The form field remembers whether the password is shown or hidden. |
| Screens → Validation | Sign-up sends its form to be checked and shows the errors it gets back. |
| **4. Saving the account** | |
| Screens → Storage service | Sign-up saves the account, sign-in and profile read it, and logout deletes it. |
| Storage service → Device store | Stores the account as text on the phone and reads it back. |

</details>

## How it's checked

The app comes with 27 automated tests: small programs that use it like a person would (signing up, signing in, logging out) and check the result. They run on every change, and the CI badge at the top shows whether they pass.

## What it doesn't do

This is a learning project, not a real product:

- Your account stays on your phone. There is no online service behind the app.
- Signing in doesn't check your password, because the app never stores one.
- The menu is fixed, and its category buttons don't filter anything.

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
