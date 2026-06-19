import { stopEvent } from '../api/utils';
import type { CharacterCardProps } from './components-types';
import { useAppDispatch, useUpdateLocation } from '../hooks/hooks';
import { useSelector } from 'react-redux';
import { hasSelected, toggle } from '../store/favorites-slice';
import type { RootState } from '../store/store';
import { Checkbox } from './Checkbox';
import { useContext } from 'react';
import { AppContext, SIZE_IMG } from '../constants';
import Image from 'next/image';

export function CharacterCard(props: CharacterCardProps) {
  const { image, name, species, id } = props.character;
  const { updateParam, navigate } = useUpdateLocation();
  const isSelected = useSelector((state: RootState) => hasSelected(state)(id));
  const dispatch = useAppDispatch();

  const handleToggle = () =>
    dispatch(toggle({ id: id, value: props.character }));

  const getDetails = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    stopEvent(e);
    const url = updateParam('details', id.toString());
    navigate.push(url);
  };
  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const themeStyle = isDefaultTheme
    ? 'bg-white'
    : 'bg-gray-800 text-amber-600 hover:text-black';

  return (
    <div
      onClick={getDetails}
      data-testid="character-card"
      className={`w-[230px] h-min-[310px] ${themeStyle} p-4 rounded-lg shadow-md hover:cursor-pointer hover:bg-amber-200`}
    >
      <Image
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-t-lg"
        width={SIZE_IMG}
        height={SIZE_IMG}
        loading="eager"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold">{name}</h3>
        <p className="text-gray-600">{species}</p>
      </div>
      <Checkbox isChecked={isSelected} onChange={handleToggle} />
    </div>
  );
}
