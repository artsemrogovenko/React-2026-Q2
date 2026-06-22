import React, { useContext } from 'react';
import { MyButton } from './MyButton.tsx';
import type { PaginationProps } from './components-types.ts';
import { AppContext, DEFAULT_PAGE, KEY_PREV_PAGE } from '../constants.ts';
import { stopEvent } from '../api/utils.ts';
import { useLocalStorage, useUpdateLocation } from '../hooks/hooks.ts';
import { PageIndicator } from './PageIndicator.tsx';
import { useDispatch } from 'react-redux';
import { rickMortyApi } from '../services/rickMorty.ts';
import { useTranslations } from 'next-intl';

export function Pagination(props: PaginationProps) {
  const { isVisible, searchParams } = props;
  const context = useContext(AppContext);
  const [, setStorageValue] = useLocalStorage(KEY_PREV_PAGE, '');
  const updatePrevPage = (value: string) => setStorageValue(value);

  const { pagePrev, pageNext } = context?.pages ?? {
    pageNext: null,
    pagePrev: null,
  };
  const { updateParam, page, navigate } = useUpdateLocation();
  const isDisabledPrev = pagePrev === null;
  const isDisabledNext = pagePrev === pageNext || pageNext === null;

  const dispatch = useDispatch();
  const handleUpdate = () => {
    dispatch(
      rickMortyApi.util.invalidateTags([
        {
          type: 'Characters',
          id: JSON.stringify(props.searchParams),
        },
      ])
    );
  };
  const handleStep = (
    event: React.MouseEvent<HTMLButtonElement>,
    action: 'Prev' | 'Next'
  ) => {
    stopEvent(event);
    let url: string = '';
    switch (action) {
      case 'Next':
        if (pageNext !== null) {
          updatePrevPage(pageNext.toString());
        }
        url = updateParam(
          'page',
          pageNext?.toString() || DEFAULT_PAGE.toString()
        );

        break;
      case 'Prev':
        if (pagePrev !== null) {
          updatePrevPage(pagePrev.toString());
          url = updateParam(
            'page',
            pagePrev?.toString() || DEFAULT_PAGE.toString()
          );
        }
        break;
      default:
        break;
    }
    navigate.push(url);
  };
  const pageCurrent = page ? page : searchParams.page.toString();

  const t = useTranslations('Pagination');

  return (
    <div
      className={
        isVisible ? 'flex gap-2 items-center justify-center-safe m-2' : 'hidden'
      }
      onClick={stopEvent}
    >
      <MyButton
        text={t('refresh-page')}
        onClick={handleUpdate}
        data-testid="refresh-page"
      />
      <MyButton
        text={t('prev')}
        isDisabled={isDisabledPrev}
        style={isDisabledPrev ? 'opacity-50 cursor-not-allowed hidden' : ''}
        onClick={(e) => handleStep(e, 'Prev')}
      />
      <PageIndicator text={pageCurrent} />
      <MyButton
        text={t('next')}
        isDisabled={isDisabledNext}
        style={isDisabledNext ? 'opacity-50 cursor-not-allowed hidden' : ''}
        onClick={(e) => handleStep(e, 'Next')}
      />
    </div>
  );
}
