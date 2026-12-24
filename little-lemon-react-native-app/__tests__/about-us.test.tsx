// Screen test for the About Us tab.
import { render } from '@testing-library/react-native';
import AboutUs from '../app/(tabs)/about-us';

describe('about us', () => {
  it('shows the opening hours and how to reach the restaurant', async () => {
    const screen = await render(<AboutUs />);

    expect(screen.getByText(/Sunday to Friday/)).toBeTruthy();
    expect(screen.getByText(/123 Main Street/)).toBeTruthy();
    expect(screen.getByText(/\(123\) 456-7890/)).toBeTruthy();
  });

  it('describes its pictures for screen readers', async () => {
    const screen = await render(<AboutUs />);

    expect(screen.getByLabelText("The restaurant's dining area")).toBeTruthy();
    expect(screen.getByLabelText('Two chefs at work in the kitchen')).toBeTruthy();
    expect(screen.getByLabelText('Two chefs smiling in the kitchen')).toBeTruthy();
  });

  it('marks its section titles as headings for screen readers', async () => {
    const screen = await render(<AboutUs />);

    expect(screen.getByRole('header', { name: 'Little Lemon' })).toBeTruthy();
    expect(screen.getByRole('header', { name: 'ABOUT US' })).toBeTruthy();
    expect(screen.getByRole('header', { name: 'CONTACT' })).toBeTruthy();
  });
});
