import React, { useState } from 'react';
import { SubmitButton } from './SubmitButton';
import { ClearButton } from './ClearButton';
import type { ControlsProps } from './controls-types';
import {
  FLEX_STYLE_ROUNDED,
  KEY_PREV_QUERY,
  MAX_SEARCH_LENGTH,
} from '../constants';
import { useLocalStorage } from '../hooks/hooks';
import { stopEvent } from '../api/utils';

export function Controls(props: ControlsProps) {
  const [storeValue] = useLocalStorage(KEY_PREV_QUERY, '');
  const [searchQuery, setSearchQuery] = useState(storeValue);

  const handleSearch = async (
    event: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> => {
    if (event) stopEvent(event);
    props.onSubmit(searchQuery);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const resetInput = (
    e?:
      | React.KeyboardEvent<HTMLInputElement>
      | React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e?.stopPropagation();
    setSearchQuery('');
    props.onSubmit('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      resetInput(e);
    }
  };
  return (
    <form
      data-testid="character-search-form"
      className={`${FLEX_STYLE_ROUNDED} max-w-sm text-center`}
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
          onClick={(e) => e.stopPropagation()}
        />
        {searchQuery && <ClearButton reset={resetInput} />}
      </div>
      <SubmitButton />
    </form>
  );
}
