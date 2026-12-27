import { AccessibilityInfo } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';
import FormField from './FormField';

describe('FormField', () => {
  beforeEach(() => jest.clearAllMocks());

  it('renders its title label', async () => {
    await render(<FormField title="Email" value="" handleChangeText={() => {}} />);
    expect(screen.getByText('Email')).toBeTruthy();
  });

  it('shows the error message when an error is provided', async () => {
    await render(
      <FormField title="Email" value="" handleChangeText={() => {}} error="Email is required" />,
    );
    expect(screen.getByText('Email is required')).toBeTruthy();
  });

  it('reads a new error aloud for screen readers, and nothing without one', async () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    await render(<FormField title="Email" value="" handleChangeText={() => {}} />);
    expect(announce).not.toHaveBeenCalled();

    await screen.rerender(
      <FormField title="Email" value="" handleChangeText={() => {}} error="Email is required" />,
    );
    expect(announce).toHaveBeenCalledTimes(1);
    expect(announce).toHaveBeenCalledWith('Email is required');
  });

  it('draws the field with a light edge that stands out on the green', async () => {
    await render(<FormField title="Email" value="" handleChangeText={() => {}} />);
    expect(screen.getByLabelText('Email').parent?.props.className).toContain('border-gray-100');
  });

  it('calls handleChangeText when the user types', async () => {
    const handleChangeText = jest.fn();
    await render(
      <FormField
        title="Email"
        value=""
        placeholder="you@example.com"
        handleChangeText={handleChangeText}
      />,
    );

    await fireEvent.changeText(screen.getByPlaceholderText('you@example.com'), 'jane@example.com');

    expect(handleChangeText).toHaveBeenCalledWith('jane@example.com');
  });
});
