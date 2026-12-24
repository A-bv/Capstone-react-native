import { useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { MAX_FONT_SCALE, Text } from '../../components/ScaledText';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../constants';
import FormField from '../../components/FormField';
import CustomButton from '../../components/CustomButton';
import FormScreen from '../../components/FormScreen';
import { Ionicons } from '@expo/vector-icons';
import { getUser, signIn } from '../../utils/storage';
import { validateSignIn } from '../../utils/validation';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Typing also clears the error.
  const update = (value: string) => {
    setEmail(value);
    setError(null);
  };

  // The keyboard's Go key is never disabled, so a second press is ignored here.
  const submit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const validationError = validateSignIn(email, await getUser());
      if (validationError) {
        setError(validationError);
      } else {
        await signIn();
        router.replace('/home');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // A link can open this screen first. Then there is nothing to go back to,
  // so the arrow opens the first screen instead.
  const goBack = () => {
    if (router.canDismiss()) {
      router.dismissAll();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <FormScreen>
        <View className="w-full flex-1 justify-center px-4 my-6">
          <TouchableOpacity
            onPress={goBack}
            className="self-start p-2.5 -ml-2.5 -mt-2.5"
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>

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
              Sign in for <Text className="text-primary-yellow">great daily offers</Text>
            </Text>

            <FormField
              title="Email"
              value={email}
              handleChangeText={update}
              otherStyles="mt-7"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              returnKeyType="go"
              onSubmitEditing={submit}
              error={error}
            />

            <CustomButton
              title="Sign in"
              handlePress={submit}
              containerStyles="mt-14"
              isLoading={isSubmitting}
            />

            <View className="flex-row flex-wrap items-center justify-center pt-3 gap-x-2">
              <Text className="text-lg text-center text-gray-100 font-karla-regular">
                {"Don't have an account?"}
              </Text>
              <Link
                href="/sign-up"
                className="py-2 text-lg font-karla-regular text-secondary-pale"
                maxFontSizeMultiplier={MAX_FONT_SCALE}
              >
                Sign up
              </Link>
            </View>
          </View>
        </View>
      </FormScreen>
    </SafeAreaView>
  );
};

export default SignIn;
