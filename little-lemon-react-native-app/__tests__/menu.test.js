// Screen test for the menu's category filter.
import { render, fireEvent } from '@testing-library/react-native';
import Home from '../app/(tabs)/home';

// Keeps button press animations from running after a test ends.
jest.useFakeTimers();
afterEach(() => {
  jest.runOnlyPendingTimers();
});

describe('menu', () => {
  it('shows every dish at first', async () => {
    const screen = await render(<Home />);

    expect(screen.getByText('Greek Salad')).toBeTruthy();
    expect(screen.getByText('Specialty Dessert')).toBeTruthy();
  });

  it('marks the menu title and each dish name as headings for screen readers', async () => {
    const screen = await render(<Home />);

    expect(screen.getByRole('header', { name: 'OUR MENU' })).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Greek Salad' })).toBeTruthy();
  });

  it('shows only the dishes of the selected category', async () => {
    const screen = await render(<Home />);
    await fireEvent.press(screen.getByText('Desserts'));

    expect(screen.getByText('Specialty Dessert')).toBeTruthy();
    expect(screen.queryByText('Greek Salad')).toBeNull();
  });

  it('shows every dish again when the category is pressed twice', async () => {
    const screen = await render(<Home />);
    await fireEvent.press(screen.getByText('Desserts'));
    await fireEvent.press(screen.getByText('Desserts'));

    expect(screen.getByText('Greek Salad')).toBeTruthy();
  });

  it('tells screen readers which category is selected', async () => {
    const screen = await render(<Home />);
    const desserts = screen.getByRole('button', { name: 'Desserts' });
    expect(desserts.props.accessibilityState.selected).toBe(false);

    await fireEvent.press(desserts);

    expect(screen.getByRole('button', { name: 'Desserts' }).props.accessibilityState.selected).toBe(
      true,
    );
  });

  it('describes its header picture for screen readers', async () => {
    const screen = await render(<Home />);

    expect(screen.getByLabelText('A server holding a tray of bruschetta')).toBeTruthy();
  });
});
