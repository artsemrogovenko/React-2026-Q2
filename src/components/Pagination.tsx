import React, { useContext } from 'react';
import { MyButton } from './MyButton';
import type { PaginationProps } from './components-types';
import { AppContext, DEFAULT_PAGE, KEY_PREV_PAGE } from '../constants';
import { stopEvent } from '../api/utils';
import { useLocalStorage, useUpdateLocation } from '../hooks/hooks';
import { useNavigate } from 'react-router';
import { PageIndicator } from './PageIndicator';
import { useDispatch } from 'react-redux';
import { rickMortyApi } from '../services/rickMorty';

export function Pagination(props: PaginationProps) {
  const navigate = useNavigate();
  const { isVisible } = props;
  const context = useContext(AppContext);
  const [, setStorageValue] = useLocalStorage(KEY_PREV_PAGE, '');
  const updatePrevPage = (value: string) => setStorageValue(value);

  const { pagePrev, pageNext } = context?.pages ?? {
    pageNext: null,
    pagePrev: null,
  };
  const { updateParam, page } = useUpdateLocation();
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
    navigate(url);
  };
  const pageCurrent = page ? page : '';
  return (
    <div
      className={
        isVisible ? 'flex gap-2 items-center justify-center-safe m-2' : 'hidden'
      }
      onClick={stopEvent}
    >
      <MyButton text="Refresh" onClick={handleUpdate} />
      <MyButton
        text="Prev"
        isDisabled={isDisabledPrev}
        style={isDisabledPrev ? 'opacity-50 cursor-not-allowed hidden' : ''}
        onClick={(e) => handleStep(e, 'Prev')}
      />
      <PageIndicator text={pageCurrent} />
      <MyButton
        text="Next"
        isDisabled={isDisabledNext}
        style={isDisabledNext ? 'opacity-50 cursor-not-allowed hidden' : ''}
        onClick={(e) => handleStep(e, 'Next')}
      />
    </div>
  );
}
