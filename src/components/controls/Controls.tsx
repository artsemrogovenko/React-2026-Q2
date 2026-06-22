import React, { useContext, useState } from 'react';
import { SubmitButton } from './SubmitButton.tsx';
import { ClearButton } from './ClearButton.tsx';
import type { ControlsProps } from './controls-types.ts';
import {
  AppContext,
  FLEX_STYLE_ROUNDED,
  KEY_PREV_QUERY,
  MAX_SEARCH_LENGTH,
} from '../constants.ts';
import { useLocalStorage } from '../hooks/hooks.ts';
import { stopEvent } from '../api/utils.ts';
import { useTranslations } from 'next-intl';

export function Controls(props: ControlsProps) {
  const [storeValue] = useLocalStorage(KEY_PREV_QUERY, '');
  const [searchQuery, setSearchQuery] = useState(storeValue);
  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const themeStyle = !isDefaultTheme ? 'text-gray-300 font-bold' : '';

  const handleSearch = async (
    event: React.SubmitEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();
    if (event) stopEvent(event);
    return props.onSubmit(searchQuery);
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
  const t = useTranslations('Search');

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
          placeholder={t('search-input-field')}
          className={`w-full border-2 rounded-l-sm h-[45px] px-4 pr-8 ${themeStyle}`}
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
          name="name"
        />
        {searchQuery && <ClearButton reset={resetInput} />}
      </div>
      <SubmitButton />
    </form>
  );
}
