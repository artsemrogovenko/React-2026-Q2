import { DEFAULT_PAGE } from '../constants';

export const PageIndicator = ({ text }: { text: string }) => {
  const isFirstPage = text == DEFAULT_PAGE.toString();
  const isHidden = text && isFirstPage ? 'hidden' : '';
  return <span className={`mt-4 px-4 py-2 rounded ${isHidden}`}>{text}</span>;
};
