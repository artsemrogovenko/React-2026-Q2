import { stopEvent } from '../api/utils';
import type { MyButtonProps } from './components-types';

export const MyButton = ({
  text,
  isDisabled = false,
  style = '',
  ...props
}: MyButtonProps) => {
  return (
    <button
      className={`mt-4 px-4 py-2 rounded ${style}`}
      disabled={isDisabled}
      onClick={(e) => {
        stopEvent(e);
        props.onClick?.(e);
      }}
      {...props}
    >
      {text}
    </button>
  );
};
