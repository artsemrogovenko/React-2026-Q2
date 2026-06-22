import { useContext } from 'react';
import { stopEvent } from '../api/utils.ts';
import { CloseDetail } from '../components/CloseDetail.tsx';
import { AppContext, FLEX_STYLE_ROUNDED } from '../constants.ts';

export function DetailsBlock({ children }: { children: React.ReactNode }) {
  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const bgColor = isDefaultTheme
    ? 'bg-amber-100'
    : ' bg-emerald-800 text-black';
  return (
    <div className="flex flex-col flex-1 w-full" onClick={stopEvent}>
      <div
        className={`${FLEX_STYLE_ROUNDED} flex-col w-full h-fit max-h-[70vh] sticky top-0 items-center min-h-fit gap-y-4 ${bgColor} `}
      >
        {children}
        <CloseDetail />
      </div>
    </div>
  );
}
