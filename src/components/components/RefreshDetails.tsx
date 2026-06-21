import { useDispatch } from 'react-redux';
import { rickMortyApi } from '../services/rickMorty.ts';
import { MyButton } from './MyButton.tsx';
import { useContext } from 'react';
import { AppContext } from '../constants.ts';

export function RefreshDetails({
  characterId,
  episodesIds,
}: {
  characterId: number;
  episodesIds: number[];
}) {
  const dispatch = useDispatch();

  const handleDetails = () => {
    dispatch(
      rickMortyApi.util.invalidateTags([{ type: 'Details', id: characterId }])
    );
  };
  const handleEpisodes = () => {
    dispatch(
      rickMortyApi.util.invalidateTags([
        { type: 'Episodes', id: episodesIds.map((id) => String(id)).join(',') },
      ])
    );
  };
  const context = useContext(AppContext);
  const textStyle = !context.isDefaultTheme ? 'text-white' : 'text-black';

  return (
    <div className={`flex gap-2 ${textStyle}`}>
      <MyButton
        text={'Refresh Details'}
        onClick={handleDetails}
        className="w-fit"
      />
      <MyButton
        text={'Refresh episodes'}
        onClick={handleEpisodes}
        className="w-fit"
      />
    </div>
  );
}
