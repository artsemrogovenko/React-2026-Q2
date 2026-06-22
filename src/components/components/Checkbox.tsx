import { useTranslations } from 'next-intl';
import type { CheckboxProps } from './components-types.ts';

export function Checkbox(props: CheckboxProps) {
  const { isChecked, onChange } = props;

  const t = useTranslations('Checkbox');

  return (
    <div
      className="flex w-full e-8 gap-2 uppercase"
      onClick={(e) => e.stopPropagation()}
    >
      <input
        className="size-5 items-center"
        data-testid="mark-favorite"
        type="checkbox"
        onChange={onChange}
        checked={isChecked}
      />
      {isChecked ? t('in-favorites') : t('add-to-favorites')}
    </div>
  );
}
