import noImage from '../assets/no-image.svg';
import { Fragment } from 'react/jsx-runtime';
import componentStyle from './component.module.css';
import type { ProfileType } from './types.ts';

export default function Profile(props: ProfileType) {
  const formData = props;

  const fields = Object.entries(formData)
    .filter(([k]) => k !== 'picture')
    .map(([key, value]) => {
      return (
        <Fragment key={`Profile${key}`}>
          <label className="grid grid-cols-2 ">
            {key.toUpperCase()}
            <input
              readOnly
              defaultValue={value || ''}
              className={`${componentStyle.fields} ${value ? componentStyle.fieldsEffect : ''}`}
            />
          </label>
          <hr />
        </Fragment>
      );
    });
  const image = formData.picture;
  return (
    <div>
      <img
        alt="avatar"
        src={image ? image : noImage}
        className="size-[200px]"
      />
      <div className="grid items-start w-[300px]">{fields} </div>
    </div>
  );
}
