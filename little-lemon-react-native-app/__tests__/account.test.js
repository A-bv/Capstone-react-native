// Screen tests for the account flows. They live outside app/ so that
// Expo Router does not treat them as screens.
import React from 'react';
import { Alert, TextInput } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SignUp from '../app/(auth)/sign-up';
import SignIn from '../app/(auth)/sign-in';
import Profile from '../app/(tabs)/profile';
import { getUser, saveUser } from '../utils/storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Icon fonts cannot load in tests.
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  dismissAll: jest.fn(),
  canDismiss: jest.fn(() => false),
};
jest.mock('expo-router', () => ({
  // A getter, because this runs before mockRouter is assigned.
  get router() {
    return mockRouter;
  },
  useRouter: () => mockRouter,
  // In tests a screen is shown once, so focus means mount.
  useFocusEffect: (effect) => require('react').useEffect(effect, [effect]),
  Link: () => null,
}));

// Keeps button press animations from running after a test ends.
jest.useFakeTimers();
afterEach(() => {
  jest.runOnlyPendingTimers();
});

const jane = { username: 'jane', email: 'jane@example.com' };

const fill = (screen, ...values) => {
  const inputs = screen.UNSAFE_getAllByType(TextInput);
  values.forEach((value, i) => fireEvent.changeText(inputs[i], value));
};

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe('sign up', () => {
  it('shows the validation errors and saves nothing', async () => {
    const screen = render(<SignUp />);
    fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Username is required')).toBeTruthy();
    expect(await getUser()).toBeNull();
  });

  it('clears a field error once the user types in it', async () => {
    const screen = render(<SignUp />);
    fireEvent.press(screen.getByText('Create account'));
    await screen.findByText('Username is required');
    fill(screen, jane.username);

    expect(screen.queryByText('Username is required')).toBeNull();
    expect(screen.getByText('Email is required')).toBeTruthy();
  });

  it('saves the account, then opens Home', async () => {
    const screen = render(<SignUp />);
    fill(screen, jane.username, jane.email);
    fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getUser()).toEqual(jane);
  });

  it('saves the name and email without the spaces around them', async () => {
    const screen = render(<SignUp />);
    fill(screen, ` ${jane.username} `, ` ${jane.email} `);
    fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getUser()).toEqual(jane);
  });

  it('shows a message and stays when saving fails', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    AsyncStorage.setItem.mockRejectedValueOnce(new Error('disk full'));
    const screen = render(<SignUp />);
    fill(screen, jane.username, jane.email);
    fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
});

describe('sign in', () => {
  const signIn = (email) => {
    const screen = render(<SignIn />);
    fill(screen, email);
    fireEvent.press(screen.getByText('Sign In'));
    return screen;
  };

  it('asks to sign up when there is no account', async () => {
    const screen = signIn(jane.email);

    expect(await screen.findByText(/No account found/)).toBeTruthy();
  });

  it('rejects another email', async () => {
    await saveUser(jane);
    const screen = signIn('john@example.com');

    expect(await screen.findByText(/does not match/)).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('opens Home when the email matches, ignoring case', async () => {
    await saveUser(jane);
    signIn('Jane@Example.com');

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
  });
});

describe('profile', () => {
  it('removes the account after the logout is confirmed', async () => {
    // Press the confirm button of the "Are you sure?" alert.
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons.find((button) => button.text === 'Log out').onPress(),
      );
    await saveUser(jane);
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Logout'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getUser()).toBeNull();
  });

  it('sends a guest to sign up', async () => {
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Create account'));

    expect(mockRouter.push).toHaveBeenCalledWith('/sign-up');
    expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
  });
});
