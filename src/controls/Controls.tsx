import React from 'react';
import { SubmitButton } from './SubmitButton';
import { ClearButton } from './ClearButton';
import type { ControlsProps } from './controls-types';
import { MAX_SEARCH_LENGTH } from '../constants';
import { useLocalStorage } from '../hooks/hooks';

export function Controls(props: ControlsProps) {
  const [searchQuery, setSearchQuery] = useLocalStorage('previous', '');

  const handleSearch = async (
    e: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setSearchQuery(searchQuery);
    return props.onSubmit(searchQuery);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const resetInput = () => {
    setSearchQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      resetInput();
    }
  };

  return (
    <form
      data-testid="character-search-form"
      className="flex  p-6 rounded-lg border-2 max-w-sm text-center"
      onSubmit={handleSearch}
    >
      <div className="relative flex-1">
        <input
          data-testid="character-search-input"
          type="text"
          maxLength={MAX_SEARCH_LENGTH}
          placeholder="Search Input Field"
          className="w-full border-2 rounded-l-sm h-[45px] px-4 pr-8"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        {searchQuery && <ClearButton reset={resetInput} />}
      </div>
      <SubmitButton />
    </form>
  );
}
