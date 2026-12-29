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
    const user = { email: 'jane@example.com' };
    await saveUser(user);
    expect(await getUser()).toEqual(user);
  });

  it('treats saved data that cannot be read as no account', async () => {
    await AsyncStorage.setItem('user', '{not json');
    expect(await getUser()).toBeNull();
  });

  it.each([
    ['an object with no email', '{"name":"Jane"}'],
    ['an empty email', '{"email":""}'],
    ['an email that is not text', '{"email":42}'],
    ['plain text', '"jane@example.com"'],
    ['null', 'null'],
  ])('treats saved data with %s as no account', async (_, saved) => {
    await AsyncStorage.setItem('user', saved);
    expect(await getUser()).toBeNull();
  });

  it('passes storage errors to the caller', async () => {
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disk full'));
    await expect(saveUser({ email: 'jane@example.com' })).rejects.toThrow('disk full');
  });

  it('gives the account only while its owner is signed in', async () => {
    const user = { email: 'jane@example.com' };
    await saveUser(user);
    expect(await getSignedInUser()).toBeNull();

    await signIn();
    expect(await getSignedInUser()).toEqual(user);
  });

  it('keeps the account when its owner signs out', async () => {
    const user = { email: 'jane@example.com' };
    await saveUser(user);
    await signIn();
    await signOut();

    expect(await getSignedInUser()).toBeNull();
    expect(await getUser()).toEqual(user);
  });

  it('removes a stored user and the signed-in mark', async () => {
    await saveUser({ email: 'jane@example.com' });
    await signIn();
    await removeUser();

    expect(await getUser()).toBeNull();
    expect(await getSignedInUser()).toBeNull();
  });
});
