import { View, Image } from 'react-native';
import { Text } from './ScaledText';

const Header = ({ title, subtitle, description, imageSource, imageLabel }) => {
  return (
    <View className="min-h-[240px] flex-row justify-between bg-primary-green px-4 pt-8 pb-6">
      <View className="flex-1 justify-start" style={{ maxWidth: '60%' }}>
        <Text className="text-3xl text-primary-yellow font-markazi-medium">{title}</Text>
        <Text className="text-xl text-white font-karla-regular">{subtitle}</Text>
        {description && (
          <Text className="text-base text-white font-karla-regular mt-2">{description}</Text>
        )}
      </View>
      <View className="justify-start mt-2">
        <Image
          source={imageSource}
          accessible
          accessibilityRole="image"
          accessibilityLabel={imageLabel}
          className="w-40 h-40 rounded-xl ml-4"
        />
      </View>
    </View>
  );
};

export default Header;
