import { MyButton } from './MyButton.tsx';
import { useContext } from 'react';
import { AppContext } from '../constants.ts';
import { stopEvent } from '../api/utils.ts';

export const CloseDetail = () => {
  const context = useContext(AppContext);
  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    stopEvent(e);
    context?.closeDetails();
  };
  return <MyButton text="Close" onClick={handleClick} style={'font-bold'} />;
};
