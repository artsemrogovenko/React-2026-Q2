import { stopEvent } from '../api/utils';
import type { CharacterCardProps } from './components-types';
import { useUpdateLocation } from '../hooks/hooks';
import { useNavigate } from 'react-router';

export function CharacterCard(props: CharacterCardProps) {
  const { image, name, species, id } = props.character;
  const { updateParam } = useUpdateLocation();
  const navigate = useNavigate();

  const getDetails = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    stopEvent(e);
    const url = updateParam('details', id.toString());
    navigate(url, { replace: true });
  };

  return (
    <div
      onClick={getDetails}
      data-testid="character-card"
      className="w-[230px] h-[310px] bg-white p-4 rounded-lg shadow-md hover:cursor-pointer hover:bg-amber-200"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold">{name}</h3>
        <p className="text-gray-600">{species}</p>
      </div>
    </div>
  );
}
