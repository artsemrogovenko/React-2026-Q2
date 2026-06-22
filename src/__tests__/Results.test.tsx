import { render, screen } from '@testing-library/react';
import { ResultsHandler } from '../components/results/ResultsHandler';
import '@testing-library/jest-dom';
import { charactersResponse } from './__mock__/charactersData';
import { Wrapper } from './__mock__/wrapper';

test('Show the message error', () => {
  render(
    <Wrapper>
      <ResultsHandler data={null} loading={false} error={'not found'} />;
    </Wrapper>
  );
  const heading = screen.getByRole('heading', { level: 3 });
  expect(heading).toHaveTextContent(/not found/);
  expect(heading).toBeVisible();
});

test('Show animation when loading', () => {
  const { rerender } = render(
    <Wrapper>
      <ResultsHandler data={null} loading={true} error={''} />
    </Wrapper>
  );
  const spinner = screen.getByTestId('loading-spinner');

  expect(spinner).toBeVisible();
  rerender(
    <Wrapper>
      <ResultsHandler data={null} loading={false} error={''} />;
    </Wrapper>
  );
  expect(spinner).not.toBeVisible();
});

test('Display the right number of cards', () => {
  const response = charactersResponse;
  const countCards = Number(response.results?.length);

  render(
    <Wrapper>
      <ResultsHandler data={charactersResponse} loading={false} error={null} />
    </Wrapper>
  );
  const characters = screen.getAllByTestId('character-card');
  expect(characters).toHaveLength(countCards);
});
