// Screen tests for the startup gate: which screen opens first.
import { render, fireEvent } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import StartupGate from '../app/index';
import { saveUser, signIn } from '../utils/storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush }),
  Link: () => null,
  // Shows the address the gate asks for, so a test can read it.
  Redirect: ({ href }: { href: string }) =>
    require('react').createElement(require('react-native').Text, null, `redirect to ${href}`),
}));

// Keeps button press animations from running after a test ends.
jest.useFakeTimers();
afterEach(() => {
  jest.runOnlyPendingTimers();
});

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

describe('startup gate', () => {
  it('opens the menu when a user is signed in', async () => {
    await saveUser({ email: 'jane@example.com' });
    await signIn();
    const screen = await render(<StartupGate />);

    expect(await screen.findByText('redirect to /home')).toBeTruthy();
  });

  it('shows the welcome screen when the account is signed out', async () => {
    await saveUser({ email: 'jane@example.com' });
    const screen = await render(<StartupGate />);

    expect(await screen.findByText('Continue with Email')).toBeTruthy();
    expect(screen.queryByText('redirect to /home')).toBeNull();
  });

  it('shows the welcome screen when no account is saved', async () => {
    const screen = await render(<StartupGate />);

    expect(await screen.findByText('Continue with Email')).toBeTruthy();
    expect(screen.queryByText('redirect to /home')).toBeNull();
  });

  it('opens Sign in from the welcome screen', async () => {
    const screen = await render(<StartupGate />);
    await fireEvent.press(await screen.findByText('Continue with Email'));

    expect(mockPush).toHaveBeenCalledWith('/sign-in');
  });

  it('describes the welcome picture for screen readers', async () => {
    const screen = await render(<StartupGate />);

    expect(await screen.findByLabelText('Two cooks preparing a dish together')).toBeTruthy();
  });

  it('shows the welcome screen when the saved account cannot be read', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk error'));
    const screen = await render(<StartupGate />);

    expect(await screen.findByText('Continue with Email')).toBeTruthy();
  });
});
