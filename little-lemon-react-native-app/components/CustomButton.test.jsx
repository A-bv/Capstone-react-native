import { render, screen, fireEvent } from '@testing-library/react-native';
import CustomButton from './CustomButton';

describe('CustomButton', () => {
  it('renders its title', () => {
    render(<CustomButton title="Sign in" handlePress={() => {}} />);
    expect(screen.getByText('Sign in')).toBeTruthy();
  });

  it('calls handlePress when pressed', () => {
    const handlePress = jest.fn();
    render(<CustomButton title="Sign in" handlePress={handlePress} />);

    fireEvent.press(screen.getByText('Sign in'));

    expect(handlePress).toHaveBeenCalledTimes(1);
  });

  it('does not call handlePress while loading', () => {
    const handlePress = jest.fn();
    render(<CustomButton title="Sign in" handlePress={handlePress} isLoading />);

    fireEvent.press(screen.getByText('Sign in'));

    expect(handlePress).not.toHaveBeenCalled();
  });
});
