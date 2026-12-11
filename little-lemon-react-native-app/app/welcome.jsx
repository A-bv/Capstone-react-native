import { ScrollView, Image, View } from 'react-native';
import { MAX_FONT_SCALE, Text } from '../components/ScaledText';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../constants';
import CustomButton from '../components/CustomButton';

const Welcome = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="bg-primary-green h-full">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
        }}
      >
        <View className="w-full flex justify-center items-center min-h-[85vh] px-4">
          <Image
            source={images.cards}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Two cooks preparing a dish together"
            className="w-[300px] h-[300px]"
            resizeMode="contain"
          />

          <Text
            accessibilityRole="header"
            className="text-3xl text-white font-bold text-center font-markazi-medium"
          >
            Welcome to Little Lemon!{'\n'}
            Fresh & <Text className="text-primary-yellow">Delicious</Text>
          </Text>

          <CustomButton
            title="Continue with Email"
            handlePress={() => router.push('/sign-in')}
            containerStyles="w-full mt-7"
          />

          <View className="flex-row flex-wrap items-center justify-center pt-3 gap-x-2">
            <Text className="text-lg text-center text-gray-100 font-karla-regular">
              Maybe later?
            </Text>
            <Link
              href="/home"
              className="py-2 text-lg font-karla-regular text-secondary-pale"
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Continue
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Welcome;
