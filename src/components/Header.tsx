import { AppTitle } from './AppTitle';

export function Header() {
  return (
    <div
      className="flex w-full items-baseline justify-between"
      data-testid="header"
    >
      <AppTitle />
    </div>
  );
}
