import { Link, type Href } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { Text } from './ScaledText';

type Props = { href: Href; title: string };

// A link that reads as text. The text sits in a pressable box, so a keyboard can reach it too,
// which it cannot do with a link written as plain text.
const TextLink = ({ href, title }: Props) => (
  <Link href={href} asChild>
    <TouchableOpacity accessibilityRole="link">
      <Text className="py-2 text-lg font-karla-regular text-secondary-pale">{title}</Text>
    </TouchableOpacity>
  </Link>
);

export default TextLink;
