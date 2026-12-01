# Architecture

Little Lemon is a small React Native (Expo) restaurant app. It is almost
entirely a **Presentation** layer with a thin slice of **Logic** and
**Data**. There is no backend, no global state, and no custom native code.
On launch, `app/index.jsx` reads the saved account from the device and either
shows the Welcome screen or jumps to the main tabs. Signing up validates the
form, saves the account (never the password) to AsyncStorage, and routes to
Home; signing in verifies the typed email against that saved account.

See [`docs/architecture.svg`](docs/architecture.svg) for the diagram of how the app
is built, one block per layer: Navigation and Presentation on the left; Persistence,
Logic, Built-in content and Networking on the right; the Platform at the bottom. Each
part is explained in plain words and tagged with what it is and where it lives, and
arrows show which parts it uses. The table below maps every part to its layer and file.

| Element | Layer | What it is | What it does | File path |
|---|---|---|---|---|
| App root | Navigation | Expo Router root stack | Loads fonts, holds splash, registers the stacks | `little-lemon-react-native-app/app/_layout.jsx` |
| Entry | Navigation | Index route | Reads the saved account, redirects to Home or Welcome | `little-lemon-react-native-app/app/index.jsx` |
| Welcome | Presentation | Onboarding screen | Start sign-in, or continue as guest | `little-lemon-react-native-app/app/welcomeScreen.jsx` |
| Sign in / Sign up | Presentation | `(auth)` stack | Log in (verify email) or create an account | `little-lemon-react-native-app/app/(auth)/` |
| Home / About Us / Profile | Presentation | `(tabs)` tab bar | Menu, restaurant info, and the user profile + logout; their texts are written in the files | `little-lemon-react-native-app/app/(tabs)/` |
| Shared components | Presentation | Reusable UI | Header, FormField, CustomButton, AboutUsImages | `little-lemon-react-native-app/components/` |
| Styling | Presentation | NativeWind + Tailwind theme | Brand colours and fonts, defined once | `little-lemon-react-native-app/tailwind.config.js` |
| Local state | Presentation | React `useState` | Holds form input, errors and loading flags in memory | (within each screen and component) |
| Validation | Logic | Our own function | Checks the sign-up form and returns the errors; saves nothing | `little-lemon-react-native-app/utils/validation.js` |
| Storage service | Persistence | AsyncStorage wrapper | Saves / reads / removes the account (`user` key) | `little-lemon-react-native-app/utils/storage.js` |
| Assets | Built-in content | Bundled files + name list | Photos, icons and fonts shipped with the app; `constants/` names each image | `little-lemon-react-native-app/assets/`, `little-lemon-react-native-app/constants/` |
| Networking | Networking | (none) | None, the app has no backend | (none) |
| Platform | Platform | JavaScript, React Native, Expo | Fonts, splash, assets; no custom native, no permissions | `little-lemon-react-native-app/app.json` |
| Tests / CI | Delivery | Jest + GitHub Actions | Unit tests run on every push and pull request | `.github/workflows/ci.yml` |
