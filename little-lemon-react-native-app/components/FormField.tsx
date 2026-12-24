import { useEffect } from 'react';
import { AccessibilityInfo, View, type TextInputProps } from 'react-native';
import { Text, TextInput } from './ScaledText';
import { colors } from '../constants';

type Props = TextInputProps & {
  title: string;
  value: string;
  handleChangeText: (text: string) => void;
  otherStyles?: string;
  error?: string | null;
};

const FormField = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles = '',
  error,
  ...props
}: Props) => {
  // A screen reader stays on the button after a failed submit, so the error is read aloud.
  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  return (
    <View className={`space-y-2 ${otherStyles}`}>
      <Text className="text-base text-gray-100 font-karla-regular">{title}</Text>

      <View
        className={`w-full min-h-[64px] px-4 bg-black-100 rounded-2xl border-2 ${error ? 'border-error-onGreen' : 'border-black-200'} flex flex-row items-center`}
      >
        <TextInput
          className="flex-1 text-white font-karla-regular text-[16px]"
          value={value}
          accessibilityLabel={title}
          placeholder={placeholder}
          placeholderTextColor={colors.gray[200]}
          onChangeText={handleChangeText}
          {...props}
        />
      </View>

      {error && <Text className="text-error-onGreen text-sm font-karla-regular">{error}</Text>}
    </View>
  );
};

export default FormField;
