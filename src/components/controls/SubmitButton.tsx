import { useTranslations } from 'next-intl';

export function SubmitButton() {
  const t = useTranslations('Search');
  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 font-bold h-[45px] px-4 rounded rounded-l-none "
      type="submit"
    >
      {t('submit')}
    </button>
  );
}
