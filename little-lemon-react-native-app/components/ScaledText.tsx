import {
  Text as NativeText,
  TextInput as NativeTextInput,
  type TextInputProps,
  type TextProps,
} from 'react-native';

// Text follows the phone's text size up to twice the normal size. That meets the
// usual accessibility rule (text can grow to 200%) and keeps every layout readable:
// without a cap, the largest iOS sizes split words in half in the header.
export const MAX_FONT_SCALE = 2;

export const Text = (props: TextProps) => (
  <NativeText maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />
);

export const TextInput = (props: TextInputProps) => (
  <NativeTextInput maxFontSizeMultiplier={MAX_FONT_SCALE} {...props} />
);
