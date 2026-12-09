// Screen tests for the account flows. They live outside app/ so that
// Expo Router does not treat them as screens.
import { Alert, TextInput } from 'react-native';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SignUp from '../app/(auth)/sign-up';
import SignIn from '../app/(auth)/sign-in';
import Profile from '../app/(tabs)/profile';
import { getSignedInUser, getUser, saveUser, signIn } from '../utils/storage';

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
// In tests a screen is shown when it mounts. mockFocus shows it again.
let mockFocus;
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useFocusEffect: (effect) => {
    mockFocus = effect;
    require('react').useEffect(effect, [effect]);
  },
  Link: () => null,
}));

// Keeps button press animations from running after a test ends.
jest.useFakeTimers();
afterEach(() => {
  jest.runOnlyPendingTimers();
});

const jane = { email: 'jane@example.com' };

const fill = (screen, ...values) => {
  const inputs = screen.UNSAFE_getAllByType(TextInput);
  values.forEach((value, i) => fireEvent.changeText(inputs[i], value));
};

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe('sign up', () => {
  it('shows the validation error and saves nothing', async () => {
    const screen = render(<SignUp />);
    fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Email is required')).toBeTruthy();
    expect(await getUser()).toBeNull();
  });

  it('clears the error once the user types', async () => {
    const screen = render(<SignUp />);
    fireEvent.press(screen.getByText('Create account'));
    await screen.findByText('Email is required');
    fill(screen, 'j');

    expect(screen.queryByText('Email is required')).toBeNull();
  });

  it('rejects an invalid email and saves nothing', async () => {
    const screen = render(<SignUp />);
    fill(screen, 'not-an-email');
    fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Email address is invalid')).toBeTruthy();
    expect(await getUser()).toBeNull();
  });

  it('saves the account, signs the user in, then opens Home', async () => {
    const screen = render(<SignUp />);
    fill(screen, jane.email);
    fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getSignedInUser()).toEqual(jane);
  });

  it('saves the email without the spaces around it', async () => {
    const screen = render(<SignUp />);
    fill(screen, ` ${jane.email} `);
    fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getUser()).toEqual(jane);
  });

  it('shows a message and stays when saving fails', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    AsyncStorage.setItem.mockRejectedValueOnce(new Error('disk full'));
    const screen = render(<SignUp />);
    fill(screen, jane.email);
    fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
});

describe('sign in', () => {
  const submit = (email) => {
    const screen = render(<SignIn />);
    fill(screen, email);
    fireEvent.press(screen.getByText('Sign in'));
    return screen;
  };

  it('asks to sign up when there is no account', async () => {
    const screen = submit(jane.email);

    expect(await screen.findByText(/No account found/)).toBeTruthy();
  });

  it('clears the error once the user types', async () => {
    const screen = submit(jane.email);
    await screen.findByText(/No account found/);
    fill(screen, 'j');

    expect(screen.queryByText(/No account found/)).toBeNull();
  });

  it('rejects another email', async () => {
    await saveUser(jane);
    const screen = submit('john@example.com');

    expect(await screen.findByText(/does not match/)).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(await getSignedInUser()).toBeNull();
  });

  it('names the back button for screen readers', () => {
    const screen = render(<SignIn />);
    fireEvent.press(screen.getByRole('button', { name: 'Go back' }));

    expect(mockRouter.dismissAll).toHaveBeenCalled();
  });

  it('signs in and opens Home when the email matches, ignoring case', async () => {
    await saveUser(jane);
    submit('Jane@Example.com');

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getSignedInUser()).toEqual(jane);
  });
});

describe('profile', () => {
  it('signs out and keeps the account on the phone', async () => {
    await saveUser(jane);
    await signIn();
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Sign out'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getSignedInUser()).toBeNull();
    expect(await getUser()).toEqual(jane);
  });

  it('deletes the account after the user confirms', async () => {
    // Press the confirm button of the alert.
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons.find((button) => button.text === 'Delete').onPress(),
      );
    await saveUser(jane);
    await signIn();
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Delete account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getUser()).toBeNull();
  });

  it('keeps the account when the user cancels the deletion', async () => {
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons.find((button) => button.text === 'Cancel').onPress?.(),
      );
    await saveUser(jane);
    await signIn();
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Delete account'));

    expect(await getSignedInUser()).toEqual(jane);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('shows the account when it is shown again after a failed load', async () => {
    await saveUser(jane);
    await signIn();
    AsyncStorage.getItem.mockRejectedValueOnce(new Error('disk error'));
    const screen = render(<Profile />);
    await screen.findByText('Failed to load user data');
    await act(async () => mockFocus());

    expect(await screen.findByText(jane.email)).toBeTruthy();
  });

  it('shows a signed-out user as a guest', async () => {
    await saveUser(jane);
    const screen = render(<Profile />);

    expect(await screen.findByText('Guest User')).toBeTruthy();
  });

  it('sends a guest to sign up', async () => {
    const screen = render(<Profile />);
    fireEvent.press(await screen.findByText('Create account'));

    expect(mockRouter.push).toHaveBeenCalledWith('/sign-up');
    expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
  });
});

describe('the whole path', () => {
  it('lets a user sign in again after signing out', async () => {
    const signUp = render(<SignUp />);
    fill(signUp, jane.email);
    fireEvent.press(signUp.getByText('Create account'));
    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    signUp.unmount();

    const profile = render(<Profile />);
    fireEvent.press(await profile.findByText('Sign out'));
    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    profile.unmount();
    expect(await getSignedInUser()).toBeNull();

    const signInScreen = render(<SignIn />);
    fill(signInScreen, jane.email);
    fireEvent.press(signInScreen.getByText('Sign in'));

    await waitFor(async () => expect(await getSignedInUser()).toEqual(jane));
  });
});
