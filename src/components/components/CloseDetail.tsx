import { MyButton } from './MyButton.tsx';
import { stopEvent } from '../api/utils.ts';
import { useUpdateLocation } from '../hooks/hooks.ts';
import { useContext } from 'react';
import { AppContext } from '../constants.ts';
import { useTranslations } from 'next-intl';

export const CloseDetail = () => {
  const { deleteDetails } = useUpdateLocation();
  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const themeStyle = !isDefaultTheme ? 'text-gray-400' : '';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    stopEvent(e);
    deleteDetails();
  };
  const t = useTranslations('Details');

  return (
    <MyButton
      text={t('close')}
      onClick={handleClick}
      style={`font-bold ${themeStyle}`}
    />
  );
};
