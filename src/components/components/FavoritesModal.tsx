'use client';
import { useContext, useRef } from 'react';
import { AppContext } from '../constants.ts';
import { useAppDispatch, useAppSelector } from '../hooks/hooks.ts';
import { getIds, unselectAll } from '../store/favorites-slice.ts';
import { MyButton } from './MyButton.tsx';
import { useTranslations } from 'next-intl';
import { sendFavorites } from '../../app/[locale]/actions/client.ts';

export function FavoritesModal() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(getIds);
  const count = favorites.length;
  const link = useRef<HTMLAnchorElement>(null);

  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const bgStyle = !isDefaultTheme ? 'bg-white' : 'bg-black';
  const textStyle = isDefaultTheme ? 'text-white' : 'text-black';

  const unselect = () => {
    dispatch(unselectAll());
  };
  const t = useTranslations('Favorites');
  if (!count) return null;

  return (
    <div
      data-testid="favorites-modal"
      className={`flex flex-col rounded-lg sticky border-2 bottom-8 right-2 z-2  p-2 self-end gap-2 ${bgStyle}`}
    >
      <span className={`text-xl ${textStyle}`}>
        {count} {t('items')}
        <br /> {t('selected')}
      </span>
      <MyButton text={t('unselect')} onClick={unselect} className={`m-0`} />
      <MyButton
        text={t('download')}
        onClick={() => sendFavorites(favorites, link)}
        className={`m-0`}
      />
      <a ref={link} target={'_blank'} className="hidden" />
    </div>
  );
}
