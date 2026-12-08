import { useState } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../constants';
import FormField from '../../components/FormField';
import CustomButton from '../../components/CustomButton';
import { validateSignUp } from '../../utils/validation';
import { saveUser, signIn } from '../../utils/storage';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  // Typing also clears the error.
  const update = (value) => {
    setEmail(value);
    setError(null);
  };

  const submit = async () => {
    setErrorMessage('');
    const validationError = validateSignUp(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await saveUser({ email: email.trim() });
      await signIn();
      router.replace('/home');
    } catch (error) {
      console.error('Failed to save data:', error);
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <ScrollView>
        <View className="w-full flex justify-center min-h-[80vh] px-4 my-6">
          <Image
            source={images.logo2}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Little Lemon"
            resizeMode="contain"
            style={{ width: 165, height: 44 }}
          />
          <Text className="text-[18px] font-semibold text-white mt-4 font-karla-regular">
            Sign up for <Text className="text-primary-yellow">great daily offers</Text>
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={update}
            otherStyles="mt-10"
            keyboardType="email-address"
            error={error}
          />

          {errorMessage ? (
            <Text className="text-red-500 text-sm mt-4 text-center">{errorMessage}</Text>
          ) : null}

          <CustomButton
            title="Create account"
            handlePress={submit}
            containerStyles="mt-14"
            isLoading={isSubmitting}
          />

          <View className="flex justify-center pt-5 flex-row gap-2">
            <Text className="text-lg text-gray-100 font-karla-regular">
              Already have an account?
            </Text>
            <Link href="/sign-in" className="text-lg font-karla-regular text-secondary-pink">
              Sign in
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp;
