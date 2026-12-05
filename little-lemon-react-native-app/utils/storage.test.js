import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveUser, getUser, removeUser, signIn, signOut, getSignedInUser } from './storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('storage', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('returns null when no user is stored', async () => {
    expect(await getUser()).toBeNull();
  });

  it('saves and retrieves a user', async () => {
    const user = { username: 'jane', email: 'jane@example.com' };
    await saveUser(user);
    expect(await getUser()).toEqual(user);
  });

  it('passes storage errors to the caller', async () => {
    AsyncStorage.setItem.mockRejectedValueOnce(new Error('disk full'));
    await expect(saveUser({ username: 'jane' })).rejects.toThrow('disk full');
  });

  it('gives the account only while its owner is signed in', async () => {
    const user = { username: 'jane', email: 'jane@example.com' };
    await saveUser(user);
    expect(await getSignedInUser()).toBeNull();

    await signIn();
    expect(await getSignedInUser()).toEqual(user);
  });

  it('keeps the account when its owner signs out', async () => {
    const user = { username: 'jane', email: 'jane@example.com' };
    await saveUser(user);
    await signIn();
    await signOut();

    expect(await getSignedInUser()).toBeNull();
    expect(await getUser()).toEqual(user);
  });

  it('removes a stored user and the signed-in mark', async () => {
    await saveUser({ username: 'jane' });
    await signIn();
    await removeUser();

    expect(await getUser()).toBeNull();
    expect(await getSignedInUser()).toBeNull();
  });
});
