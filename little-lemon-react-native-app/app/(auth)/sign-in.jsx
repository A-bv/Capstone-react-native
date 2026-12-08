import { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../constants';
import FormField from '../../components/FormField';
import CustomButton from '../../components/CustomButton';
import { Ionicons } from '@expo/vector-icons';
import { getUser, signIn } from '../../utils/storage';
import { validateSignIn } from '../../utils/validation';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const submit = async () => {
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      const error = validateSignIn(email, await getUser());
      if (error) {
        setErrorMessage(error);
      } else {
        await signIn();
        router.replace('/home');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <ScrollView>
        <View className="w-full flex justify-center min-h-[80vh] px-4 my-6">
          <TouchableOpacity
            onPress={() => router.dismissAll()}
            style={{ position: 'absolute', top: 20, left: 20 }}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>

          <Image
            source={images.logo2}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Little Lemon"
            resizeMode="contain"
            style={{ width: 165, height: 44 }}
          />
          <Text className="text-[18px] font-semibold text-white mt-4 font-karla-regular">
            Sign in for <Text className="text-primary-yellow">great daily offers</Text>
          </Text>

          <FormField
            title="Email"
            value={email}
            handleChangeText={setEmail}
            otherStyles="mt-7"
            keyboardType="email-address"
          />

          {errorMessage ? (
            <Text className="text-red-500 text-sm mt-4 text-center">{errorMessage}</Text>
          ) : null}

          <CustomButton
            title="Sign in"
            handlePress={submit}
            containerStyles="mt-14"
            isLoading={isSubmitting}
          />

          <View className="flex justify-center pt-5 flex-row gap-2">
            <Text className="text-lg text-gray-100 font-karla-regular">Don't have an account?</Text>
            <Link href="/sign-up" className="text-lg font-karla-regular text-secondary-pink">
              Sign up
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
