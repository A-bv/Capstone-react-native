import { useState } from 'react';
import { Alert, View, Image } from 'react-native';
import { MAX_FONT_SCALE, Text } from '../../components/ScaledText';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../constants';
import FormField from '../../components/FormField';
import CustomButton from '../../components/CustomButton';
import FormScreen from '../../components/FormScreen';
import { isSameEmail, validateSignUp } from '../../utils/validation';
import { getUser, saveUser, signIn } from '../../utils/storage';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // Typing also clears the error.
  const update = (value: string) => {
    setEmail(value);
    setError(null);
  };

  const createAccount = async () => {
    setIsSubmitting(true);
    try {
      await saveUser({ email: email.trim() });
      await signIn();
      router.replace('/home');
    } catch (err) {
      console.error('Failed to save data:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // The keyboard's Go key is never disabled, so a second press is ignored here.
  const submit = async () => {
    if (isSubmitting) return;
    const validationError = validateSignUp(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    let saved;
    try {
      saved = await getUser();
    } catch (err) {
      console.error('Failed to read data:', err);
      setError('Something went wrong. Please try again.');
      setIsSubmitting(false);
      return;
    }

    // The phone keeps one account, so a new email would erase the saved one: ask first.
    if (saved && !isSameEmail(saved.email, email)) {
      setIsSubmitting(false);
      Alert.alert(
        'Replace the account?',
        'This phone already has an account. A new one erases it.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Replace', style: 'destructive', onPress: createAccount },
        ],
      );
    } else {
      await createAccount();
    }
  };

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <FormScreen>
        <View className="w-full flex-1 justify-center px-4 my-6">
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
            Sign up for <Text className="text-primary-yellow">great daily offers</Text>
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={update}
            otherStyles="mt-10"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            returnKeyType="go"
            onSubmitEditing={submit}
            error={error}
          />

          <CustomButton
            title="Create account"
            handlePress={submit}
            containerStyles="mt-14"
            isLoading={isSubmitting}
          />

          <View className="flex-row flex-wrap items-center justify-center pt-3 gap-x-2">
            <Text className="text-lg text-center text-gray-100 font-karla-regular">
              Already have an account?
            </Text>
            <Link
              href="/sign-in"
              className="py-2 text-lg font-karla-regular text-secondary-pale"
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Sign in
            </Link>
          </View>
        </View>
      </FormScreen>
    </SafeAreaView>
  );
};

export default SignUp;
