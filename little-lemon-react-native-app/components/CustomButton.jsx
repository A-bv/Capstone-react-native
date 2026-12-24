import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text } from './ScaledText';
import { colors } from '../constants';

const CustomButton = ({ title, handlePress, containerStyles, textStyles, isLoading }) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className={`bg-primary-yellow rounded-xl min-h-[62px] flex flex-row justify-center items-center ${containerStyles} ${
        isLoading ? 'opacity-50' : ''
      }`}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isLoading, busy: !!isLoading }}
    >
      <Text className={`text-primary-green font-karla-regular text-lg text-center ${textStyles}`}>
        {title}
      </Text>

      {isLoading && (
        <ActivityIndicator
          animating={isLoading}
          color={colors.primary.green}
          size="small"
          className="ml-2"
        />
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
