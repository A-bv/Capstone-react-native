// Screen tests for the account flows. They live outside app/ so that
// Expo Router does not treat them as screens.
import { AccessibilityInfo, Alert } from 'react-native';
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
  dismissTo: jest.fn(),
  canDismiss: jest.fn(() => false),
};
// In tests a screen is shown when it mounts. mockFocus shows it again.
let mockFocus: () => () => void;
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useFocusEffect: (effect: () => () => void) => {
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

// Types in the email field, found by its label like a screen reader would.
const fill = async (screen: Awaited<ReturnType<typeof render>>, email: string) => {
  await fireEvent.changeText(screen.getByLabelText('Email'), email);
};

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe('sign up', () => {
  it('shows the validation error and saves nothing', async () => {
    const screen = await render(<SignUp />);
    await fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Email is required')).toBeTruthy();
    expect(await getUser()).toBeNull();
  });

  it('clears the error once the user types', async () => {
    const screen = await render(<SignUp />);
    await fireEvent.press(screen.getByText('Create account'));
    await screen.findByText('Email is required');
    await fill(screen, 'j');

    expect(screen.queryByText('Email is required')).toBeNull();
  });

  it('rejects an invalid email and saves nothing', async () => {
    const screen = await render(<SignUp />);
    await fill(screen, 'not-an-email');
    await fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Enter an email like name@example.com')).toBeTruthy();
    expect(await getUser()).toBeNull();
  });

  it('saves the account, signs the user in, then opens Home', async () => {
    const screen = await render(<SignUp />);
    await fill(screen, jane.email);
    await fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getSignedInUser()).toEqual(jane);
  });

  it('saves the email without the spaces around it', async () => {
    const screen = await render(<SignUp />);
    await fill(screen, ` ${jane.email} `);
    await fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getUser()).toEqual(jane);
  });

  it('signs in to the saved account when its email is typed again', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await saveUser(jane);
    const screen = await render(<SignUp />);
    await fill(screen, 'Jane@Example.com');
    await fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(alert).not.toHaveBeenCalled();
  });

  it('asks before replacing the saved account, and keeps it on cancel', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await saveUser(jane);
    const screen = await render(<SignUp />);
    await fill(screen, 'john@example.com');
    await fireEvent.press(screen.getByText('Create account'));

    await waitFor(() => expect(alert).toHaveBeenCalled());
    const cancel = alert.mock.calls[0][2]?.find((button) => button.style === 'cancel');
    expect(cancel).toBeDefined();
    expect(cancel?.onPress).toBeUndefined();
    expect(await getUser()).toEqual(jane);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('replaces the saved account once the user agrees', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await saveUser(jane);
    const screen = await render(<SignUp />);
    await fill(screen, 'john@example.com');
    await fireEvent.press(screen.getByText('Create account'));
    await waitFor(() => expect(alert).toHaveBeenCalled());
    const replace = alert.mock.calls[0][2]?.find((button) => button.text === 'Replace');
    await act(async () => replace?.onPress?.());

    expect(await getUser()).toEqual({ email: 'john@example.com' });
    expect(mockRouter.replace).toHaveBeenCalledWith('/home');
  });

  it('shows a message and stays when the saved account cannot be read', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<SignUp />);
    await fill(screen, jane.email);
    await fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('shows a message and stays when saving fails', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disk full'));
    const screen = await render(<SignUp />);
    await fill(screen, jane.email);
    await fireEvent.press(screen.getByText('Create account'));

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
});

describe('sign in', () => {
  const submit = async (email: string) => {
    const screen = await render(<SignIn />);
    await fill(screen, email);
    await fireEvent.press(screen.getByText('Sign in'));
    return screen;
  };

  it('asks to sign up when there is no account', async () => {
    const screen = await submit(jane.email);

    expect(await screen.findByText(/No account found/)).toBeTruthy();
  });

  it('asks to sign up when the saved account cannot be read', async () => {
    await AsyncStorage.setItem('user', '{not json');
    const screen = await submit(jane.email);

    expect(
      await screen.findByText('No account found on this device. Please sign up first.'),
    ).toBeTruthy();
  });

  it('shows a message and stays when signing in fails', async () => {
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    await saveUser(jane);
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disk full'));
    const screen = await submit(jane.email);

    expect(await screen.findByText('Something went wrong. Please try again.')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('clears the error once the user types', async () => {
    const screen = await submit(jane.email);
    await screen.findByText(/No account found/);
    await fill(screen, 'j');

    expect(screen.queryByText(/No account found/)).toBeNull();
  });

  it('rejects another email', async () => {
    await saveUser(jane);
    const screen = await submit('john@example.com');

    expect(await screen.findByText(/does not match/)).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(await getSignedInUser()).toBeNull();
  });

  it('goes back to the first screen, with a back button named for screen readers', async () => {
    mockRouter.canDismiss.mockReturnValueOnce(true);
    const screen = await render(<SignIn />);
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));

    expect(mockRouter.dismissAll).toHaveBeenCalled();
  });

  it('opens the first screen from the back button when a link opened Sign in directly', async () => {
    const screen = await render(<SignIn />);
    await fireEvent.press(screen.getByRole('button', { name: 'Go back' }));

    expect(mockRouter.replace).toHaveBeenCalledWith('/');
    expect(mockRouter.dismissAll).not.toHaveBeenCalled();
  });

  it('signs in and opens Home when the email matches, ignoring case', async () => {
    await saveUser(jane);
    await submit('Jane@Example.com');

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    expect(await getSignedInUser()).toEqual(jane);
  });
});

describe.each([
  ['sign up', SignUp],
  ['sign in', SignIn],
])('the email field of %s', (name, Form) => {
  it('is set up for typing an email', async () => {
    const screen = await render(<Form />);
    const { props } = screen.getByLabelText('Email');

    expect(props.keyboardType).toBe('email-address');
    expect(props.autoCapitalize).toBe('none');
    expect(props.autoCorrect).toBe(false);
    expect(props.autoComplete).toBe('email');
  });

  it('ignores a second press of the Go key while the first is running', async () => {
    // Holds the read of the saved account, so the first submit is still running.
    let finishRead: (() => void) | undefined;
    jest
      .mocked(AsyncStorage.getItem)
      .mockImplementationOnce(
        () => new Promise<string | null>((resolve) => (finishRead = () => resolve(null))),
      );
    const screen = await render(<Form />);
    await fill(screen, jane.email);
    const field = screen.getByLabelText('Email');
    const first = fireEvent(field, 'submitEditing');
    await waitFor(() => expect(finishRead).toBeDefined());
    const second = fireEvent(field, 'submitEditing');
    finishRead?.();
    await Promise.all([first, second]);

    expect(AsyncStorage.getItem).toHaveBeenCalledTimes(1);
  });

  it('submits the form from the keyboard', async () => {
    await saveUser(jane);
    const screen = await render(<Form />);
    await fill(screen, jane.email);
    await fireEvent(screen.getByLabelText('Email'), 'submitEditing');

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
  });
});

describe('profile', () => {
  it('signs out and keeps the account on the phone', async () => {
    await saveUser(jane);
    await signIn();
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Sign out'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getSignedInUser()).toBeNull();
    expect(await getUser()).toEqual(jane);
  });

  it('deletes the account after the user confirms', async () => {
    // Press the confirm button of the alert.
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons?.find((button) => button.text === 'Delete')?.onPress?.(),
      );
    await saveUser(jane);
    await signIn();
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Delete account'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getUser()).toBeNull();
  });

  it('keeps the account when the user cancels the deletion', async () => {
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons?.find((button) => button.text === 'Cancel')?.onPress?.(),
      );
    await saveUser(jane);
    await signIn();
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Delete account'));

    expect(await getSignedInUser()).toEqual(jane);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('closes the screens above the first one when there are some', async () => {
    mockRouter.canDismiss.mockReturnValueOnce(true);
    await saveUser(jane);
    await signIn();
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Sign out'));

    await waitFor(() => expect(mockRouter.dismissAll).toHaveBeenCalled());
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });

  it('shows a message and stays when signing out fails', async () => {
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.removeItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Sign out'));

    expect(await screen.findByText('Failed to sign out')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(await getSignedInUser()).toEqual(jane);
  });

  it('reads a failure aloud for screen readers', async () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.removeItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Sign out'));

    await waitFor(() => expect(announce).toHaveBeenCalledWith('Failed to sign out'));
  });

  it('names the loading wheel for screen readers', async () => {
    // Holds the read of the account, so the wheel stays on screen.
    jest.mocked(AsyncStorage.getItem).mockImplementationOnce(() => new Promise(() => {}));
    const screen = await render(<Profile />);

    expect(screen.getByLabelText('Loading your profile')).toBeTruthy();
  });

  it('shows a message and keeps the account when deleting fails', async () => {
    jest
      .spyOn(Alert, 'alert')
      .mockImplementation((title, message, buttons) =>
        buttons?.find((button) => button.text === 'Delete')?.onPress?.(),
      );
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.multiRemove).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Delete account'));

    expect(await screen.findByText('Failed to delete the account')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(await getUser()).toEqual(jane);
  });

  it('shows the account when it is shown again after a failed load', async () => {
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await screen.findByText('Failed to load user data');
    await act(async () => mockFocus());

    expect(await screen.findByText(jane.email)).toBeTruthy();
  });

  it('tries the sign out again from the error message', async () => {
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.removeItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Sign out'));
    await fireEvent.press(await screen.findByText('Try again'));
    await fireEvent.press(await screen.findByText('Sign out'));

    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    expect(await getSignedInUser()).toBeNull();
  });

  it('reads the account again from the error message after a failed load', async () => {
    await saveUser(jane);
    await signIn();
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Try again'));

    expect(await screen.findByText(jane.email)).toBeTruthy();
  });

  it('ignores a read that ends after the screen was left', async () => {
    await saveUser(jane);
    await signIn();
    const screen = await render(<Profile />);
    await screen.findByText(jane.email);

    // A slow read starts, the user leaves, and the account is signed out meanwhile.
    let finishRead: (() => void) | undefined;
    jest
      .mocked(AsyncStorage.getItem)
      .mockImplementationOnce(
        () => new Promise<string | null>((resolve) => (finishRead = () => resolve('true'))),
      );
    let leave: () => void = () => {};
    await act(async () => {
      leave = mockFocus();
    });
    leave();
    await AsyncStorage.removeItem('signedIn');
    await act(async () => mockFocus());
    await screen.findByText('Guest User');

    await act(async () => finishRead?.());
    expect(screen.getByText('Guest User')).toBeTruthy();
    expect(screen.queryByText(jane.email)).toBeNull();
  });

  it('shows a signed-out user as a guest', async () => {
    await saveUser(jane);
    const screen = await render(<Profile />);

    expect(await screen.findByText('Guest User')).toBeTruthy();
  });

  it('sends a guest to sign up', async () => {
    const screen = await render(<Profile />);
    await fireEvent.press(await screen.findByText('Create account'));

    expect(mockRouter.push).toHaveBeenCalledWith('/sign-up');
    expect(AsyncStorage.removeItem).not.toHaveBeenCalled();
  });
});

describe('the whole path', () => {
  it('lets a user sign in again after signing out', async () => {
    const signUp = await render(<SignUp />);
    await fill(signUp, jane.email);
    await fireEvent.press(signUp.getByText('Create account'));
    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/home'));
    await signUp.unmount();

    const profile = await render(<Profile />);
    await fireEvent.press(await profile.findByText('Sign out'));
    await waitFor(() => expect(mockRouter.replace).toHaveBeenCalledWith('/'));
    await profile.unmount();
    expect(await getSignedInUser()).toBeNull();

    const signInScreen = await render(<SignIn />);
    await fill(signInScreen, jane.email);
    await fireEvent.press(signInScreen.getByText('Sign in'));

    await waitFor(async () => expect(await getSignedInUser()).toEqual(jane));
  });
});
