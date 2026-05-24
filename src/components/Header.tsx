import { AppTitle } from './AppTitle';
import { NavLink } from 'react-router';
import { ThemeSwitch } from './ThemeSwitch';

export function Header() {
  return (
    <div
      className="flex w-full items-baseline justify-between"
      data-testid="header"
    >
      <AppTitle />
      <ThemeSwitch />
      <NavLink to="/about" className="uppercase text-2xl  ">
        about
      </NavLink>
    </div>
  );
}
