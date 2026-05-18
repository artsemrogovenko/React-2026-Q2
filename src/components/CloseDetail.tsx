import { MyButton } from './MyButton.tsx';
import { useUpdateLocation } from '../hooks/hooks.ts';
import { useContext } from 'react';
import { AppContext } from '../constants.ts';

export const CloseDetail = () => {
  const context = useContext(AppContext);
  const { deleteDetails } = useUpdateLocation();
  const handleClick = () => {
    context?.closeDetails();
    deleteDetails();
  };
  return <MyButton text="Close" onClick={handleClick} style={'font-bold'} />;
};
