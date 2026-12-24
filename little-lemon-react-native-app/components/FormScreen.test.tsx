import { Keyboard, ScrollView, type EmitterSubscription, type KeyboardEvent } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { Text } from './ScaledText';
import FormScreen from './FormScreen';

describe('FormScreen', () => {
  afterEach(() => jest.restoreAllMocks());

  it('renders its content', async () => {
    await render(
      <FormScreen>
        <Text>Sign in</Text>
      </FormScreen>,
    );
    expect(screen.getByText('Sign in')).toBeTruthy();
  });

  it('listens for the keyboard while shown and stops when removed', async () => {
    const subscriptions: { remove: jest.Mock }[] = [];
    const addListener = jest.spyOn(Keyboard, 'addListener').mockImplementation(() => {
      const subscription = { remove: jest.fn() };
      subscriptions.push(subscription);
      return subscription as unknown as EmitterSubscription;
    });

    await render(
      <FormScreen>
        <Text>Sign in</Text>
      </FormScreen>,
    );
    expect(addListener).toHaveBeenCalledWith('keyboardDidShow', expect.any(Function));

    await screen.unmount();
    subscriptions.forEach(({ remove }) => expect(remove).toHaveBeenCalledTimes(1));
  });

  it('scrolls to the end of the form when the keyboard opens', async () => {
    const listeners: Record<string, (event: KeyboardEvent) => void> = {};
    jest.spyOn(Keyboard, 'addListener').mockImplementation((event, callback) => {
      listeners[event] = callback;
      return { remove: jest.fn() } as unknown as EmitterSubscription;
    });
    const scrollToEnd = jest
      .spyOn(ScrollView.prototype, 'scrollToEnd')
      .mockImplementation(() => {});

    await render(
      <FormScreen>
        <Text>Sign in</Text>
      </FormScreen>,
    );
    listeners.keyboardDidShow({} as KeyboardEvent);
    expect(scrollToEnd).toHaveBeenCalledWith({ animated: true });
  });
});
