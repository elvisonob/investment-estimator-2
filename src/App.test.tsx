import { render, screen } from '@testing-library/react';
import user from '@testing-library/user-event';
import App from './App';

test('displays the landing page on initial render', () => {
  render(<App />);
  const heading = screen.getByRole('heading', {
    name: 'How much could your investments grow?',
  });
  const getStartedLink = screen.getByRole('link', { name: /Get Started/i });

  expect(getStartedLink).toBeInTheDocument();
  expect(heading).toBeInTheDocument();
});

test('navigates to the calculator when Get Started is clicked', async () => {
  render(<App />);
  const getStartedLink = screen.getByRole('link', { name: /Get Started/i });
  await user.click(getStartedLink);
  expect(
    screen.getByRole('spinbutton', { name: /initial Investment/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('spinbutton', { name: /annual Investment/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('spinbutton', { name: /expected return/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('spinbutton', { name: /duration/i }),
  ).toBeInTheDocument();
});
