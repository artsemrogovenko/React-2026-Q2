import { AppTitle } from './AppTitle.tsx';
import { Link, usePathname } from '../../i18n/navigation.ts';
import { APP_ROUTES } from '../constants.ts';

import { ThemeSwitch } from './ThemeSwitch.tsx';
import { useTranslations } from 'next-intl';
import { LangSwitch } from './LangSwitch.tsx';

export function Header() {
  const pathname = usePathname();
  const isAbout = pathname?.includes(APP_ROUTES.about);
  const t = useTranslations('Header');
  return (
    <div
      className="flex w-full items-baseline justify-between"
      data-testid="header"
    >
      <AppTitle text={t('title')} />
      <LangSwitch />
      <ThemeSwitch />
      {!isAbout && (
        <Link href={`${APP_ROUTES.about}`} className="uppercase text-2xl  ">
          {t('about')}
        </Link>
      )}
    </div>
  );
}
