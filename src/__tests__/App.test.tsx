import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders app component', () => {
  render(<App />);
  expect(screen.getByText(/Retro 5e Worldbuilder/i)).toBeInTheDocument();
});