// Screen tests with the real router: they run the three layouts and move
// between the real screens, which the other screen tests replace with mocks.
import { renderRouter, screen, fireEvent, waitFor, within } from 'expo-router/testing-library';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSignedInUser, saveUser, signIn } from '../utils/storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Icon fonts cannot load in tests.
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('navigation', () => {
  it('goes from the welcome screen to Sign in and back', async () => {
    await renderRouter('./app');
    await fireEvent.press(await screen.findByText('Continue with Email'));
    await waitFor(() => expect(screen).toHavePathname('/sign-in'));

    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
    await waitFor(() => expect(screen).toHavePathname('/'));
    expect(await screen.findByText('Continue with Email')).toBeTruthy();
  });

  it('opens the welcome screen from the back arrow when a link opened Sign in', async () => {
    await renderRouter('./app', { initialUrl: '/sign-in' });
    await fireEvent.press(await screen.findByRole('button', { name: 'Go back' }));

    await waitFor(() => expect(screen).toHavePathname('/'));
    expect(await screen.findByText('Continue with Email')).toBeTruthy();
  });

  it('signs up, shows the tabs, and signs out from Profile', async () => {
    await renderRouter('./app', { initialUrl: '/sign-up' });
    await fireEvent.changeText(await screen.findByLabelText('Email'), 'jane@example.com');
    await fireEvent.press(screen.getByText('Create account'));
    await waitFor(() => expect(screen).toHavePathname('/home'));

    await fireEvent.press(screen.getByRole('button', { name: /Profile/ }));
    await waitFor(() => expect(screen).toHavePathname('/profile'));
    expect(await screen.findByText('jane@example.com')).toBeTruthy();

    await fireEvent.press(screen.getByText('Sign out'));
    await waitFor(() => expect(screen).toHavePathname('/'));
    expect(await getSignedInUser()).toBeNull();
  });

  it.each([
    ['signing in', 'Sign in'],
    ['signing up', 'Create account'],
  ])('leaves no welcome screen to go back to after %s', async (_, button) => {
    if (button === 'Sign in') await saveUser({ email: 'jane@example.com' });
    await renderRouter('./app');
    await fireEvent.press(await screen.findByText('Continue with Email'));
    if (button === 'Create account') {
      await fireEvent.press(await screen.findByRole('link', { name: 'Sign up' }));
    }
    await fireEvent.changeText(await screen.findByLabelText('Email'), 'jane@example.com');
    await fireEvent.press(screen.getByRole('button', { name: button }));
    await waitFor(() => expect(screen).toHavePathname('/home'));

    expect(router.canGoBack()).toBe(false);
  });

  it('has no address of its own for the welcome screen', async () => {
    await renderRouter('./app', { initialUrl: '/welcome' });

    expect(await screen.findByText('Page could not be found.')).toBeTruthy();
    expect(screen.queryByText('Continue with Email')).toBeNull();
  });

  it('marks the selected tab with a bar, not only a color', async () => {
    await renderRouter('./app', { initialUrl: '/home' });
    const tab = (name: RegExp) => screen.getByRole('button', { name });
    expect(
      within(await waitFor(() => tab(/Home/))).getByTestId('selected-tab-marker'),
    ).toBeTruthy();

    await fireEvent.press(tab(/About Us/));
    await waitFor(() => expect(screen).toHavePathname('/about-us'));
    expect(within(tab(/About Us/)).getByTestId('selected-tab-marker')).toBeTruthy();
  });

  it('opens Home at start when a user is signed in', async () => {
    await saveUser({ email: 'jane@example.com' });
    await signIn();
    await renderRouter('./app');

    await waitFor(() => expect(screen).toHavePathname('/home'));
  });
});
