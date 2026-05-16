import type { Character } from 'rickmortyapi';
import type { MouseEvent, ReactNode } from 'react';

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
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  isDisabled?: boolean;
  isVisible?: boolean;
  style?: string;
  className?: string;
  'data-testid'?: string;
};

export type ToHomepageProps = {
  className?: string;
  text?: string;
};
