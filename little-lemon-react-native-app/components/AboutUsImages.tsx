import { View, Image } from 'react-native';
import { images } from '../constants';

const AboutUsImages = () => {
  const aboutUsImages = [
    { source: images.teamsA, label: 'Two chefs at work in the kitchen' },
    { source: images.teamsB, label: 'Two chefs smiling in the kitchen' },
  ];

  return (
    <View className="flex-row gap-3 mt-11">
      {aboutUsImages.map((image) => (
        <Image
          key={image.label}
          source={image.source}
          accessible
          accessibilityRole="image"
          accessibilityLabel={image.label}
          className="flex-1 h-32 rounded-xl"
        />
      ))}
    </View>
  );
};

export default AboutUsImages;
