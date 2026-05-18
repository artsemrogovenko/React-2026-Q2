import { stopEvent } from '../api/utils.ts';
import { CloseDetail } from '../components/CloseDetail.tsx';
import { FLEX_STYLE_ROUNDED } from '../constants.ts';

export function DetailsBlock({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-col flex-1 w-full h-fit max-h-[70dvh] sticky top-0"
      onClick={stopEvent}
    >
      <div
        className={`${FLEX_STYLE_ROUNDED} flex-col w-full items-center min-h-fit gap-y-4 bg-amber-100`}
      >
        {children}
        <CloseDetail />
      </div>
    </div>
  );
}
