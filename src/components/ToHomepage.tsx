import type { ToHomepageProps } from './components-types';

export const ToHomepage = (props: ToHomepageProps) => {
  const handleClick = () => {};

  return (
    <button
      data-testid="go-homepage"
      className={`${props.className}  bg-fuchsia-800 capitalize`}
      onClick={handleClick}
    >
      back to homepage
    </button>
  );
};
