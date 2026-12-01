import AsyncStorage from '@react-native-async-storage/async-storage';

// Errors are not caught here, so each screen can tell the user what failed.
export const saveUser = async (user) => {
  await AsyncStorage.setItem('user', JSON.stringify(user));
};

export const getUser = async () => {
  const user = await AsyncStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const removeUser = async () => {
  await AsyncStorage.removeItem('user');
};
