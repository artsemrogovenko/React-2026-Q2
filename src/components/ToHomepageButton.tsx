import type { ToHomepageProps } from './components-types';
import { MyButton } from './MyButton';
import { useUpdateLocation } from '../hooks/hooks';

export const ToHomepageButton = (props: ToHomepageProps) => {
  const { resetUrl } = useUpdateLocation();
  const handleClick = props.handler ? props.handler : () => resetUrl();

  return (
    <MyButton
      text="back to homepage"
      data-testid="go-homepage"
      className={`${props.className}  bg-fuchsia-800 capitalize`}
      onClick={handleClick}
    />
  );
};
