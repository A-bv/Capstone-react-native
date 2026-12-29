import { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './ScaledText';
import FormField from './FormField';
import CustomButton from './CustomButton';
import FormScreen from './FormScreen';
import TextLink from './TextLink';
import { images } from '../constants';

// What Sign in and Sign up both keep while the form is open.
export const useAuthForm = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Typing also clears the error.
  const update = (value: string) => {
    setEmail(value);
    setError(null);
  };

  // Saving or reading failed: the details go to the log, the user gets a short message.
  const showFailure = (err: unknown) => {
    console.error(err);
    setError('Something went wrong. Please try again.');
  };

  // The welcome screen stays under the menu otherwise, and going back would show it.
  const openMenu = () => {
    router.dismissTo('/');
    router.replace('/home');
  };

  return { email, update, error, setError, isSubmitting, setIsSubmitting, showFailure, openMenu };
};

type Props = {
  action: 'Sign in' | 'Sign up';
  buttonTitle: string;
  email: string;
  onChangeEmail: (value: string) => void;
  error: string | null;
  isSubmitting: boolean;
  onSubmit: () => void;
  footerText: string;
  footerLink: { href: Href; title: string };
  onBack?: () => void;
};

// The screen shared by Sign in and Sign up: logo, heading, email field, button and the
// link to the other form. Each screen keeps its own way of submitting.
const AuthForm = ({
  action,
  buttonTitle,
  email,
  onChangeEmail,
  error,
  isSubmitting,
  onSubmit,
  footerText,
  footerLink,
  onBack,
}: Props) => (
  <SafeAreaView className="bg-primary-green h-full">
    <FormScreen>
      <View className="w-full flex-1 justify-center px-4 my-6">
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            className="self-start p-2.5 -ml-2.5 -mt-2.5"
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        )}

        <View className="flex-1 justify-center">
          <Image
            source={images.logo2}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Little Lemon"
            resizeMode="contain"
            style={{ width: 165, height: 44 }}
          />
          <Text
            accessibilityRole="header"
            className="text-[18px] font-semibold text-white mt-4 font-karla-regular"
          >
            {`${action} for `}
            <Text className="text-primary-yellow">great daily offers</Text>
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={onChangeEmail}
            // The back arrow takes room, so the field sits a little higher under it.
            otherStyles={onBack ? 'mt-7' : 'mt-10'}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            returnKeyType="go"
            onSubmitEditing={onSubmit}
            error={error}
          />

          <CustomButton
            title={buttonTitle}
            handlePress={onSubmit}
            containerStyles="mt-14"
            isLoading={isSubmitting}
          />

          <View className="flex-row flex-wrap items-center justify-center pt-3 gap-x-2">
            <Text className="text-lg text-center text-gray-100 font-karla-regular">
              {footerText}
            </Text>
            <TextLink href={footerLink.href} title={footerLink.title} />
          </View>
        </View>
      </View>
    </FormScreen>
  </SafeAreaView>
);

export default AuthForm;
