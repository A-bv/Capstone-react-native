import { render, screen } from '@testing-library/react-native';
import AboutUsImages from './AboutUsImages';

describe('AboutUsImages', () => {
  it('shows both team photos with a description', async () => {
    await render(<AboutUsImages />);
    expect(screen.getByRole('image', { name: 'Two chefs at work in the kitchen' })).toBeTruthy();
    expect(screen.getByRole('image', { name: 'Two chefs smiling in the kitchen' })).toBeTruthy();
  });
});
