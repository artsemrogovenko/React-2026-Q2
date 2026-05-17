import { type Character } from 'rickmortyapi';
import { DescriptionItem } from './DescriptionItem.tsx';
import {
  ejectEpisodesIds,
  getEpisodeDetails,
  showEpisodesNames,
} from '../api/utils.ts';
import { useEffect } from 'react';
import { MySpinner } from '../components/Loader.tsx';
import { FLEX_STYLE_ROUNDED } from '../constants.ts';
import type { CharacterEpisode } from '../app-types.ts';
import { useRequest, useUpdateLocation } from '../hooks/hooks.ts';
import { Indicator } from './Indicator.tsx';

export function Details({ character }: { character: Character }) {
  const { updateParam } = useUpdateLocation();

  const { isLoading, requestData, results } = useRequest<
    CharacterEpisode | CharacterEpisode[]
  >();

  const { episode, gender, image, location, name, species, status, type, id } =
    character;

  useEffect(() => {
    const episodesIds = ejectEpisodesIds(episode);
    requestData(() => getEpisodeDetails(episodesIds));
    if (id) updateParam('details', id.toString());
  }, [requestData, episode]);

  return (
    <div className="flex flex-col  w-full">
      <div
        data-testid="character-details"
        className={`${FLEX_STYLE_ROUNDED} flex-col w-full min-h-fit gap-y-4 `}
      >
        <div className="flex  gap-2">
          <div className="flex size-1/2 size-max-[412px] rounded-2xl">
            <img src={image} alt={name} className="size-full object-cover" />
          </div>

          <div className={`flex flex-col w-[50%]`}>
            <h3 className="text-[3vw] font-bold ">{name}</h3>
            <div className="flex flex-col ">
              <div className="flex justify-center">
                <Indicator style={status} />
                <span className="text-lg">{`${status} - ${species}, ${gender}`}</span>
              </div>
              {type && DescriptionItem('Type', type, 'text-lg')}
              {DescriptionItem('Seen in:', location.name, 'text-[1.5vw]')}
            </div>
          </div>
        </div>
        {isLoading ? (
          <MySpinner />
        ) : (
          results !== null &&
          DescriptionItem(
            'Episodes:',
            showEpisodesNames(results.data),
            'text-lg border-1 inline-block max-h-[30dvh] overflow-y-auto border-amber-300 p-1'
          )
        )}
      </div>
      {/* <CloseDetail /> */}
    </div>
  );
}
