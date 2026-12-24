import AsyncStorage from '@react-native-async-storage/async-storage';

// The account kept on the phone: an email, with no password.
export type User = { email: string };

// The names under which the account and the signed-in mark are kept on the device.
const USER_KEY = 'user';
const SIGNED_IN_KEY = 'signedIn';

// Errors are not caught here, so each screen can tell the user what failed.
export const saveUser = async (user: User): Promise<void> => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

// Saved data that cannot be read counts as no account, so signing up again replaces it.
export const getUser = async (): Promise<User | null> => {
  const user = await AsyncStorage.getItem(USER_KEY);
  try {
    return user ? (JSON.parse(user) as User) : null;
  } catch {
    return null;
  }
};

// Signing out keeps the account, so the same email can sign in again.
export const signIn = async (): Promise<void> => {
  await AsyncStorage.setItem(SIGNED_IN_KEY, 'true');
};

export const signOut = async (): Promise<void> => {
  await AsyncStorage.removeItem(SIGNED_IN_KEY);
};

// The account when its owner is signed in, null otherwise.
export const getSignedInUser = async (): Promise<User | null> => {
  const signedIn = await AsyncStorage.getItem(SIGNED_IN_KEY);
  return signedIn ? getUser() : null;
};

export const removeUser = async (): Promise<void> => {
  await AsyncStorage.multiRemove([USER_KEY, SIGNED_IN_KEY]);
};
