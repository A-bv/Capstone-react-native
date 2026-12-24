import { render, screen } from '@testing-library/react-native';
import Header from './Header';

const mockWindow = { fontScale: 1 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: () => ({ width: 390, height: 844, scale: 3, fontScale: mockWindow.fontScale }),
}));

const renderHeader = () =>
  render(
    <Header
      title="Little Lemon"
      subtitle="Chicago"
      description="A family-owned restaurant."
      imageSource={1}
      imageLabel="A plate of food"
    />,
  );

describe('Header', () => {
  it('shows its texts and labels its photo', async () => {
    mockWindow.fontScale = 1;
    await renderHeader();
    expect(screen.getByText('Little Lemon')).toBeTruthy();
    expect(screen.getByText('Chicago')).toBeTruthy();
    expect(screen.getByText('A family-owned restaurant.')).toBeTruthy();
    expect(screen.getByRole('image', { name: 'A plate of food' })).toBeTruthy();
  });

  it('puts the photo beside the text at normal text size', async () => {
    mockWindow.fontScale = 1;
    await renderHeader();
    const photo = screen.getByRole('image', { name: 'A plate of food' });
    expect(photo).toHaveStyle({ marginLeft: 16, marginTop: 0 });
  });

  it('moves the photo under the text at large text size', async () => {
    mockWindow.fontScale = 2;
    await renderHeader();
    const photo = screen.getByRole('image', { name: 'A plate of food' });
    expect(photo).toHaveStyle({ marginLeft: 0, marginTop: 16 });
  });
});
