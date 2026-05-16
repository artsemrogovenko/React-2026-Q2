import { AppTitle } from './AppTitle';
import { NavLink } from 'react-router';

export function Header() {
  return (
    <div
      className="flex w-full items-baseline justify-between"
      data-testid="header"
    >
      <AppTitle />
      <NavLink to="/about" className="uppercase text-2xl  ">
        about
      </NavLink>
    </div>
  );
}
