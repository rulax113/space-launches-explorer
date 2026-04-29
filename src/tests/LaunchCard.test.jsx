import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LaunchCard from '../components/LaunchCard';

const mockLaunch = {
  id: '123',
  name: 'Falcon 9 Test',
  date_utc: '2022-01-01T00:00:00Z',
  success: true,
};

describe('LaunchCard', () => {
  it('wyswietla nazwe misji', () => {
    render(
      <BrowserRouter>
        <LaunchCard launch={mockLaunch} />
      </BrowserRouter>
    );

    expect(screen.getByText('Falcon 9 Test')).toBeInTheDocument();
  });

  it('wyswietla sukces misji', () => {
    render(
      <BrowserRouter>
        <LaunchCard launch={mockLaunch} />
      </BrowserRouter>
    );

    expect(screen.getByText('✅ Sukces')).toBeInTheDocument();
  });
});