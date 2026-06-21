'use client';
import { useContext, useRef } from 'react';
import { AppContext } from '../constants.ts';
import { useAppDispatch, useAppSelector } from '../hooks/hooks.ts';
import { getFavorites, unselectAll } from '../store/favorites-slice.ts';
import { MyButton } from './MyButton.tsx';
import { makeCsv } from '../api/utils.ts';

export function FavoritesModal() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(getFavorites);
  const count = favorites.length;
  const link = useRef<HTMLAnchorElement>(null);

  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const bgStyle = !isDefaultTheme ? 'bg-white' : 'bg-black';
  const textStyle = isDefaultTheme ? 'text-white' : 'text-black';

  const unselect = () => {
    dispatch(unselectAll());
  };
  const download = () => {
    const blob = makeCsv(favorites);
    const url = URL.createObjectURL(blob);

    if (link.current) {
      link.current.href = url;
      link.current.download = `${count}_items.csv`;
      link.current.click();
    }
    URL.revokeObjectURL(url);
  };
  if (!count) return null;

  return (
    <div
      data-testid="favorites-modal"
      className={`flex flex-col rounded-lg sticky border-2 bottom-8 right-2 z-2  p-2 self-end gap-2 ${bgStyle}`}
    >
      <span className={`text-xl ${textStyle}`}>
        {count} items
        <br /> selected
      </span>
      <MyButton text="Unselect all" onClick={unselect} className={`m-0`} />
      <MyButton text="Download" onClick={download} className={`m-0`} />
      <a ref={link} target={'_blank'} className="hidden" />
    </div>
  );
}
