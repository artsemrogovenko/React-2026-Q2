import { render, screen } from '@testing-library/react';
import { SimulateError } from './SimulateError';
import '@testing-library/jest-dom';
import { vi } from 'vitest';

const originalError = console.error;
beforeAll(() => {
  console.error = vi.fn();
});

afterAll(() => {
  console.error = originalError;
});

it('Проверка на генерацию ошибки', () => {
  expect(() => render(<SimulateError simulate={true} />)).toThrow(
    'Error simulated'
  );
});
it('Проверка на ветвление', () => {
  render(<SimulateError simulate={false} />);
  expect(screen.getByText('No error')).toBeInTheDocument();
});
