import { AppTitle } from './AppTitle';
import Link from 'next/link';
import { APP_ROUTES } from '../constants.ts';

import { ThemeSwitch } from './ThemeSwitch';

export function Header() {
  return (
    <div
      className="flex w-full items-baseline justify-between"
      data-testid="header"
    >
      <AppTitle />
      <ThemeSwitch />
      <Link href={`${APP_ROUTES.about}`} className="uppercase text-2xl  ">
        about
      </Link>
    </div>
  );
}
