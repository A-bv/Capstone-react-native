import { View, ScrollView } from 'react-native';
import { Text } from '../../components/ScaledText';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import AboutUsImages from '../../components/AboutUsImages';
import { images } from '../../constants';

const AboutUs = () => {
  const description = `• Sunday to Friday:
  8:00 AM - 10:00 PM

• Saturday:
  8:00 AM - 11:00 PM`;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="bg-primary-green flex-1">
      <ScrollView
        className="bg-highlight-lightGray flex-1"
        contentContainerStyle={{ paddingBottom: 48 }}
      >
        <Header
          title="Little Lemon"
          subtitle="Chicago"
          description={description}
          imageSource={images.wallpaper}
          imageLabel="The restaurant's dining area"
        />
        <View className="p-4">
          <View>
            <Text
              accessibilityRole="header"
              className="font-bold text-highlight-darkGray text-lg mb-4"
            >
              ABOUT US
            </Text>
            <Text className="text-base text-highlight-darkGray font-karla-regular mb-4">
              We are a family-owned Mediterranean restaurant, focused on traditional recipes served
              with a modern twist. Our mission is to provide an unforgettable dining experience by
              combining delicious food, excellent service, and a warm, welcoming atmosphere.
            </Text>
          </View>
          <View>
            <Text
              accessibilityRole="header"
              className="font-bold text-highlight-darkGray text-lg mb-4"
            >
              CONTACT
            </Text>
            <Text className="text-base text-highlight-darkGray font-karla-regular mb-2">
              Address: 123 Main Street, Chicago, IL 60601
            </Text>
            <Text className="text-base text-highlight-darkGray font-karla-regular mb-2">
              Phone: (123) 456-7890
            </Text>
            <Text className="text-base text-highlight-darkGray font-karla-regular">
              Email: info@littlelemon.com
            </Text>
            <AboutUsImages />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUs;
