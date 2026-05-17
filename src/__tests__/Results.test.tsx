import { render, screen } from '@testing-library/react';
import { ResultsHandler } from '../results/ResultsHandler';
import '@testing-library/jest-dom';
import { charactersResponse } from './__mock__/charactersData';

test('Show the message error', () => {
  render(<ResultsHandler data={null} loading={false} error={'not found'} />);
  expect(screen.getByText('not found')).toBeVisible();
});

test('Show animation when loading', () => {
  const { rerender } = render(
    <ResultsHandler data={null} loading={true} error={''} />
  );
  const spinner = screen.getByTestId('loading-spinner');

  expect(spinner).toBeVisible();
  rerender(<ResultsHandler data={null} loading={false} error={''} />);
  expect(spinner).not.toBeVisible();
});

test('Display the right number of cards', () => {
  const response = charactersResponse;
  const countCards = Number(response.results?.length);

  render(
    <ResultsHandler data={charactersResponse} loading={false} error={null} />
  );
  const characters = screen.getAllByTestId('character-card');
  expect(characters).toHaveLength(countCards);
});
