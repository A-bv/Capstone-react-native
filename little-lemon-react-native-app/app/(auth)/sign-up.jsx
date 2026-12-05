import React, { useState } from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { Link, router } from "expo-router";
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from "../../constants";
import FormField from '../../components/FormField.jsx';
import CustomButton from '../../components/CustomButton.jsx';
import { validateSignUp } from '../../utils/validation';
import { saveUser } from '../../utils/storage';

const SignUp = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Typing in a field also clears that field's error.
  const update = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: undefined });
  };

  const submit = async () => {
    setErrorMessage("");
    const validationErrors = validateSignUp(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await saveUser({ username: form.username.trim(), email: form.email.trim() });
      router.replace('/home');
    } catch (error) {
      console.error('Failed to save data:', error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <ScrollView>
        <View
          className="w-full flex justify-center min-h-[80vh] px-4 my-6"
        >
          <Image
            source={images.logo2}
            resizeMode="contain"
            style={{ width: 165, height: 44 }}
          />
          <Text className="text-[18px] font-semibold text-white mt-4 font-karla-regular">
            {" "}Sign up for <Text className="text-primary-yellow"> great daily offers</Text>
          </Text>

          <FormField
            title="Username"
            value={form.username}
            handleChangeText={(value) => update('username', value)}
            otherStyles="mt-10"
            error={errors.username}
          />

          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(value) => update('email', value)}
            otherStyles="mt-7"
            keyboardType="email-address"
            error={errors.email}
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
            <Link
              href="/sign-in"
              className="text-lg font-karla-regular text-secondary-pink"
            >
              Sign in
            </Link>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default SignUp;
