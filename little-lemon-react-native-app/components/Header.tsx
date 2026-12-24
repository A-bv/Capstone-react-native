import { View, Image, useWindowDimensions, type ImageSourcePropType } from 'react-native';
import { Text } from './ScaledText';

// Above this text size the side-by-side layout leaves too little room for words,
// so the photo moves under the text.
const STACK_FONT_SCALE = 1.3;

type Props = {
  title: string;
  subtitle: string;
  description?: string;
  imageSource: ImageSourcePropType;
  imageLabel: string;
};

const Header = ({ title, subtitle, description, imageSource, imageLabel }: Props) => {
  const { fontScale } = useWindowDimensions();
  const stacked = fontScale > STACK_FONT_SCALE;

  return (
    <View
      className="min-h-[240px] justify-between bg-primary-green px-4 pt-8 pb-6"
      style={{ flexDirection: stacked ? 'column' : 'row' }}
    >
      <View className="justify-start" style={stacked ? null : { flex: 1, maxWidth: '60%' }}>
        <Text
          accessibilityRole="header"
          className="text-3xl text-primary-yellow font-markazi-medium"
        >
          {title}
        </Text>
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
          className="w-40 h-40 rounded-xl"
          style={{ marginLeft: stacked ? 0 : 16, marginTop: stacked ? 16 : 0 }}
        />
      </View>
    </View>
  );
};

export default Header;
