import type { CardsContainerProps } from './results-types.ts';
import { AppContext, FLEX_STYLE_ROUNDED } from '../constants.ts';
import { useContext } from 'react';

export function ResultsContainer(props: CardsContainerProps) {
  const { children, style } = props;
  const context = useContext(AppContext);
  const isDefaultTheme = context.isDefaultTheme;
  const bgColor = isDefaultTheme ? 'bg-gray-100' : 'bg-black';
  return (
    <div
      data-testid="search-results"
      className={`flex-1 ${FLEX_STYLE_ROUNDED} ${style} content-center items-center min-w-[282px] min-h-[380px] text-center gap-2 ${bgColor}`}
    >
      {children}
    </div>
  );
}
