import { render } from '@testing-library/react-native';
import { Text, TextInput } from './ScaledText';

describe('ScaledText', () => {
  it('caps text at twice the normal size', async () => {
    const screen = await render(<Text>Little Lemon</Text>);

    expect(screen.getByText('Little Lemon').props.maxFontSizeMultiplier).toBe(2);
  });

  it('caps text typed into a field the same way', async () => {
    const screen = await render(<TextInput accessibilityLabel="Email" />);

    expect(screen.getByLabelText('Email').props.maxFontSizeMultiplier).toBe(2);
  });
});
