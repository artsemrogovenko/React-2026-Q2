'use client';
import type { ToHomepageProps } from './components-types.ts';
import { useTranslations } from 'next-intl';
import { useUpdateLocation } from '../hooks/hooks.ts';
import { Link } from '../../i18n/navigation.ts';

export const ToHomepageButton = (props: ToHomepageProps) => {
  const { resetUrl } = useUpdateLocation();
  const handleClick = props.handler ? props.handler : () => resetUrl();
  const t = useTranslations('ToHomepage');
  return (
    <Link
      data-testid="go-homepage"
      className={`${props.className}  bg-fuchsia-800 capitalize`}
      onClick={handleClick}
      href="/"
    >
      {t('message')}
    </Link>
  );
};
