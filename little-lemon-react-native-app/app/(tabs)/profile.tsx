import { useCallback, useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Text } from '../../components/ScaledText';
import CustomButton from '../../components/CustomButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { colors, icons, images } from '../../constants';
import { getSignedInUser, removeUser, signOut } from '../../utils/storage';
import type { User } from '../../types/user';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const Profile = () => {
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Clears any old error, so a failed read or action can be tried again.
  const load = useCallback(() => {
    let active = true;
    setError(null);
    getSignedInUser()
      .then((user) => active && setUserInfo(user))
      .catch(() => active && setError('Failed to load user data'))
      .finally(() => active && setLoading(false));
    // Leaving the screen drops a read still running, so it never shows an old account.
    return () => {
      active = false;
    };
  }, []);

  // Read the account each time the screen is shown, not only the first time,
  // so that it is never out of date after a sign-up or a sign-out.
  useFocusEffect(load);

  // The error replaces the whole screen, so a screen reader is told about it.
  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  // Back to the first screen, which shows the welcome screen when nobody is signed in.
  const leave = () => {
    if (router.canDismiss()) {
      router.dismissAll();
    } else {
      router.replace('/');
    }
  };

  // Signing out keeps the account on the phone, so the same email can sign in again.
  const signOutUser = async () => {
    try {
      await signOut();
      leave();
    } catch {
      setError('Failed to sign out');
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
    Alert.alert('Delete account', 'Your email will be erased from this phone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: deleteAccount },
    ]);
  };

  // The same button logs a member out and invites a guest to sign up.
  const handleAccountPress = () => {
    if (userInfo) {
      signOutUser();
    } else {
      router.push('/sign-up');
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="bg-primary-green flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="white" accessibilityLabel="Loading your profile" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="bg-primary-green flex-1 items-center justify-center px-4">
        <Text className="text-white font-karla-regular">{error}</Text>
        <CustomButton title="Try again" handlePress={load} containerStyles="w-full mt-7" />
      </SafeAreaView>
    );
  }

  const title = userInfo?.email || 'Guest User';
  const accountText = userInfo
    ? 'Your email is saved on this phone only. Sign out to come back later, or delete the account.'
    : 'You are browsing as a guest. Create an account to see your email here.';
  const accountActionText = userInfo ? 'Sign out' : 'Create account';

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-primary-green flex-1">
      <ScrollView className="bg-highlight-lightGray">
        <Header
          title="Profile"
          subtitle="User Details"
          imageSource={images.table}
          imageLabel="Two people sharing a meal"
        />
        <View className="p-4">
          <View className="items-center mb-6">
            <Image source={images.profile} className="w-32 h-32 rounded-full mb-4 bg-gray-300" />
            <Text className="text-2xl font-bold text-highlight-darkGray text-center">{title}</Text>
          </View>
          <View className="mt-6">
            <Text
              accessibilityRole="header"
              className="text-lg font-bold text-highlight-darkGray mb-2"
            >
              ACCOUNT
            </Text>
            <Text className="text-base text-highlight-darkGray font-karla-regular">
              {accountText}
            </Text>
          </View>
          <View className="items-center mt-6">
            <TouchableOpacity
              onPress={handleAccountPress}
              accessibilityRole="button"
              className="min-h-[44px] flex-row items-center"
            >
              {userInfo ? (
                <Image source={icons.logout} className="w-8 h-8 mr-2" />
              ) : (
                <View className="mr-2">
                  <Ionicons name="person-add-outline" size={28} color={colors.primary.green} />
                </View>
              )}
              <Text className="text-base text-highlight-darkGray font-karla-regular">
                {accountActionText}
              </Text>
            </TouchableOpacity>
            {userInfo && (
              <TouchableOpacity
                onPress={confirmDelete}
                accessibilityRole="button"
                className="mt-2 min-h-[44px] justify-center px-2"
              >
                <Text className="text-sm text-error-onLight font-karla-regular">
                  Delete account
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
