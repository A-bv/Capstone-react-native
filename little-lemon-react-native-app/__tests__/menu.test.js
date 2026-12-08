// Screen test for the menu's category filter.
import { render, fireEvent } from '@testing-library/react-native';
import Home from '../app/(tabs)/home';

// Keeps button press animations from running after a test ends.
jest.useFakeTimers();
afterEach(() => {
  jest.runOnlyPendingTimers();
});

describe('menu', () => {
  it('shows every dish at first', () => {
    const screen = render(<Home />);

    expect(screen.getByText('Greek Salad')).toBeTruthy();
    expect(screen.getByText('Specialty Dessert')).toBeTruthy();
  });

  it('shows only the dishes of the selected category', () => {
    const screen = render(<Home />);
    fireEvent.press(screen.getByText('Desserts'));

    expect(screen.getByText('Specialty Dessert')).toBeTruthy();
    expect(screen.queryByText('Greek Salad')).toBeNull();
  });

  it('shows every dish again when the category is pressed twice', () => {
    const screen = render(<Home />);
    fireEvent.press(screen.getByText('Desserts'));
    fireEvent.press(screen.getByText('Desserts'));

    expect(screen.getByText('Greek Salad')).toBeTruthy();
  });

  it('tells screen readers which category is selected', () => {
    const screen = render(<Home />);
    const desserts = screen.getByRole('button', { name: 'Desserts' });
    expect(desserts.props.accessibilityState.selected).toBe(false);

    fireEvent.press(desserts);

    expect(screen.getByRole('button', { name: 'Desserts' }).props.accessibilityState.selected).toBe(
      true,
    );
  });

  it('describes its header picture for screen readers', () => {
    const screen = render(<Home />);

    expect(screen.getByLabelText('A server holding a tray of bruschetta')).toBeTruthy();
  });
});
