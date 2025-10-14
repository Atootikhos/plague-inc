import { render, screen } from '@testing-library/react';
import App from './App';
import { GameProvider } from './context/GameContext';

test('renders the dashboard', () => {
  render(
    <GameProvider>
      <App />
    </GameProvider>
  );
  const headingElement = screen.getByText(/Global Stats/i);
  expect(headingElement).toBeInTheDocument();
});
