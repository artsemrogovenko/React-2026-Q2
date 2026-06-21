import { act, render, renderHook, screen } from '@testing-library/react';
import { beforeEach, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { Controls } from '../components/controls/Controls';
import userEvent from '@testing-library/user-event';
import { useLocalStorage } from '../components/hooks/hooks';
import { KEY_PREV_QUERY } from '../components/constants.ts';
import { Wrapper } from './__mock__/wrapper';

const { result } = renderHook(() => useLocalStorage(KEY_PREV_QUERY, ''));

const mockRequest = vi.fn(async (queryRequest: string) => {
  act(() => {
    result.current[1](queryRequest);
  });
});

describe('Rendering Tests', () => {
  let input: HTMLInputElement;
  const TestContols = () => {
    return (
      <Wrapper>
        <Controls onSubmit={vi.fn()} />
      </Wrapper>
    );
  };

  beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem(KEY_PREV_QUERY, 'Dark');

    render(<TestContols />);
    input = screen.getByTestId('character-search-input') as HTMLInputElement;
  });

  it('The presence of elements and display of the preserved value', async () => {
    const submit = screen.getByRole('button', {
      name: /search/i,
    }) as HTMLButtonElement;

    expect(input).toBeInTheDocument();
    expect(submit).toBeInTheDocument();

    expect(input.value).toBe('Dark');
  });

  it('Resetting the input field and Localstorage', async () => {
    const reset = screen.getByLabelText('Clear input') as HTMLButtonElement;

    expect(reset).toBeInTheDocument();
    expect(input.value).toBe('Dark');

    await userEvent.click(reset);

    expect(input.value).toBe('');
    expect(result.current[0]).toBe('');
  });
});

describe('User Interaction Tests', () => {
  const user = userEvent.setup();
  let submit: HTMLButtonElement;
  let input: HTMLInputElement;

  beforeEach(() => {
    vi.spyOn(Storage.prototype, 'getItem');
    vi.spyOn(Storage.prototype, 'setItem');
    localStorage.clear();
    render(
      <Wrapper>
        <Controls onSubmit={mockRequest} />
      </Wrapper>
    );
    input = screen.getByTestId('character-search-input') as HTMLInputElement;
    submit = screen.getByRole('button', {
      name: /search/i,
    }) as HTMLButtonElement;
  });

  it('Saves search term to localStorage, trims whitespace before saving', async () => {
    expect(input.value).toBe('');

    await user.type(input, 'Test whitespaces  ');
    await user.click(submit);

    expect(mockRequest).toHaveBeenCalledWith('Test whitespaces  ');
    expect(localStorage.setItem).toHaveBeenCalledWith(
      KEY_PREV_QUERY,
      'Test whitespaces'
    );
  });

  it('Clear input', async () => {
    expect(input.value).toBe('');

    await user.type(input, 'Test clear');
    await user.keyboard('{Escape}');

    expect(input.value).toBe('');
  });
});
