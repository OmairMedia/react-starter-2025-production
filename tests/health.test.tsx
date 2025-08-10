import { render, screen } from '@testing-library/react';
import { HealthCheck } from '~/components/Health';

test('renders health check', () => {
  render(<HealthCheck />);
  expect(screen.getByText('OK')).toBeInTheDocument();
});
