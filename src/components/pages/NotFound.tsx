'use client';
import { ToHomepageButton } from '../components/ToHomepageButton';
import { CrossedOut } from '../components/CrossedOut';
import type { NotFoundProps } from './pages-types';
import { useTranslations } from 'next-intl';

export const NotFound = (props: NotFoundProps) => {
  const { reason, hideButton, handleFunc } = props;
  const t = useTranslations('NotFound');

  return (
    <div className="flex flex-col gap-2 sticky top-0 h-fit justify-center">
      <CrossedOut />
      <h3 className="capitalize font-bold text-[3vw] break-words whitespace-normal">
        {reason ?? t('default_reason')}
      </h3>
      {!hideButton && <ToHomepageButton handler={handleFunc} />}
    </div>
  );
};
