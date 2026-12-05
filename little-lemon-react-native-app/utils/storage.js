import AsyncStorage from '@react-native-async-storage/async-storage';

// The name under which the account is kept on the device.
const USER_KEY = 'user';

// Errors are not caught here, so each screen can tell the user what failed.
export const saveUser = async (user) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = async () => {
  const user = await AsyncStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const removeUser = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};
