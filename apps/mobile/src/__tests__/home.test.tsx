import { render, screen } from '@testing-library/react-native';

import HomeScreen from '@/app/index';

it('shows the product name and tagline', async () => {
  await render(<HomeScreen />);
  expect(screen.getByRole('header', { name: 'Botany Bay' })).toBeTruthy();
  expect(screen.getByText('A great place to grow yourself.')).toBeTruthy();
});
