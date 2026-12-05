import { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { colors, icons, images } from '../../constants';
import { getSignedInUser, removeUser, signOut } from '../../utils/storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const Profile = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  // Read the account each time the screen is shown, not only the first time,
  // so that it is never out of date after a sign-up or a logout.
  useFocusEffect(
    useCallback(() => {
      getSignedInUser()
        .then(setUserInfo)
        .catch(() => setError('Failed to load user data'))
        .finally(() => setLoading(false));
    }, []),
  );

  // Back to the first screen, which shows the welcome screen when nobody is signed in.
  const leave = () => {
    if (router.canDismiss()) {
      router.dismissAll();
    } else {
      router.replace('/');
    }
  };

  // Logging out keeps the account on the phone, so the same email can sign in again.
  const logout = async () => {
    try {
      await signOut();
      leave();
    } catch {
      setError('Failed to logout');
    }
  };

  const deleteAccount = async () => {
    try {
      await removeUser();
      leave();
    } catch {
      setError('Failed to delete the account');
    }
  };

  // Deleting cannot be undone, so it asks first.
  const confirmDelete = () => {
    Alert.alert('Delete account', 'Your name and email will be erased from this phone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: deleteAccount },
    ]);
  };

  // The same button logs a member out and invites a guest to sign up.
  const handleAccountPress = () => {
    if (userInfo) {
      logout();
    } else {
      router.push('/sign-up');
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="bg-primary-green flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="bg-primary-green flex-1 items-center justify-center">
        <Text className="text-white">{error}</Text>
      </SafeAreaView>
    );
  }

  const username = userInfo?.username || 'Guest User';
  const email = userInfo?.email || '';
  const accountText = userInfo
    ? 'Your name and email are saved on this phone only. Log out and your email signs you in again, or delete the account to erase them.'
    : 'You are browsing as a guest. Create an account to see your name and email here.';
  const accountActionText = userInfo ? 'Logout' : 'Create account';

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-primary-green flex-1">
      <Header title="Profile" subtitle="User Details" imageSource={images.table} />
      <ScrollView className="bg-highlight-lightGray p-4">
        <View className="items-center mb-6">
          <Image source={images.profile} className="w-32 h-32 rounded-full mb-4 bg-gray-300" />
          <Text className="text-2xl font-bold text-highlight-darkGray">{username}</Text>
          <Text className="text-base text-highlight-darkGray">{email}</Text>
        </View>
        <View className="mt-6">
          <Text className="text-lg font-bold text-highlight-darkGray mb-2">ACCOUNT</Text>
          <Text className="text-base text-highlight-darkGray">{accountText}</Text>
        </View>
        <View className="items-center mt-6">
          <TouchableOpacity onPress={handleAccountPress} className="flex-row items-center">
            {userInfo ? (
              <Image source={icons.logout} className="w-8 h-8 mr-2" />
            ) : (
              <View className="mr-2">
                <Ionicons name="person-add-outline" size={28} color={colors.secondary.pink} />
              </View>
            )}
            <Text className="text-base text-highlight-darkGray">{accountActionText}</Text>
          </TouchableOpacity>
          {userInfo && (
            <TouchableOpacity onPress={confirmDelete} className="mt-5">
              <Text className="text-sm text-red-500">Delete account</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
