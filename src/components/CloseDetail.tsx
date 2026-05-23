import { MyButton } from './MyButton.tsx';
import { stopEvent } from '../api/utils.ts';
import { useUpdateLocation } from '../hooks/hooks.ts';

export const CloseDetail = () => {
  const { deleteDetails } = useUpdateLocation();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    stopEvent(e);
    deleteDetails();
  };
  return <MyButton text="Close" onClick={handleClick} style={'font-bold'} />;
};
