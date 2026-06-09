import { useAppSelector } from '../hooks/hooks';
import Profile from './Profile';

export default function ProfilesContainer() {
  const formData = useAppSelector((state) => state.form);
  return (
    <div className="flex ">
      {formData.profiles.map((values, index) => (
        <Profile key={index} {...values} />
      ))}
    </div>
  );
}
