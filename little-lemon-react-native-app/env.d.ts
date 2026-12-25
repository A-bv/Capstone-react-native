// Types the code relies on but does not import: Expo's (pictures and fonts as modules).
// NativeWind's (the className prop) come from nativewind-env.d.ts, which NativeWind writes itself.
/// <reference types="expo/types" />

// Pictures are imported as modules; React Native's Image takes them as a source.
declare module '*.png' {
  import type { ImageSourcePropType } from 'react-native';
  const value: ImageSourcePropType;
  export default value;
}
declare module '*.jpg' {
  import type { ImageSourcePropType } from 'react-native';
  const value: ImageSourcePropType;
  export default value;
}
