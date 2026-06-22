import type { Character } from 'rickmortyapi';
import type { ReactNode, SVGProps } from 'react';

export type CharacterCardProps = {
  character: Character;
};

export type ErrorProps = {
  children: ReactNode;
};

export type ErrorState = {
  errorMessage: string;
};

export type MySpinnerProps = {
  size?: number;
  color?: string;
};

export type MyButtonProps = {
  text: string;
  isDisabled?: boolean;
  isVisible?: boolean;
  style?: string;
  className?: string;
  'data-testid'?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export type ToHomepageProps = {
  className?: string;
  text?: string;
  handler?: () => void;
};

export type PaginationProps = {
  isDisabled?: boolean;
  isVisible: boolean;
  searchParams: {
    name: string;
    page: number;
  };
};

export type CheckboxProps = {
  onChange: () => void;
  isChecked: boolean;
};

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
  currentColor?: string;
};
