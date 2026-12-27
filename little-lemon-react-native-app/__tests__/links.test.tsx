// The text links between the first screens, run with the real router. Each one is a pressable
// box rather than plain text, which is what lets a keyboard reach it.
import { renderRouter, screen, fireEvent, waitFor } from 'expo-router/testing-library';
import AsyncStorage from '@react-native-async-storage/async-storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Icon fonts cannot load in tests.
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe.each([
  ['/', 'Continue', '/home'],
  ['/sign-in', 'Sign up', '/sign-up'],
  ['/sign-up', 'Sign in', '/sign-in'],
])('on %s, the "%s" link', (start, name, target) => {
  it('is a box a keyboard can reach, named for screen readers, and opens its screen', async () => {
    await renderRouter('./app', { initialUrl: start });
    const link = await screen.findByRole('link', { name });

    expect(link.type).toBe('View');
    await fireEvent.press(link);
    await waitFor(() => expect(screen).toHavePathname(target));
  });
});
