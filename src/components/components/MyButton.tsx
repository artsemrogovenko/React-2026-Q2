import { stopEvent } from '../api/utils.ts';
import type { MyButtonProps } from './components-types.ts';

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
