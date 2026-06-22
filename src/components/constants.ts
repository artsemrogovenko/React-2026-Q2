'use client';
import { createContext } from 'react';
import type { AppContextType } from './app-types.ts';

export const SUCCESS = 200;
export const NOT_FOUND = 404;
export const FETCH_ERR_MSG = 'NO INTERNET CONNECTION';
export const NOT_FOUND_DETAIL = 'Failed to get character more details';
export const MAX_SEARCH_LENGTH = 30;
export const FLEX_STYLE_ROUNDED = 'flex p-6 rounded-lg border-2';
export const EMPTY_OBJECT = Object.create({});

export const API_URL = 'https://rickandmortyapi.com/api/character/';

export const testError = () => {
  throw new Error('Return to home page?');
};

export const DEFAULT_PAGE = 1;
export const KEY_PREV_PAGE = 'prevPage';
export const KEY_PREV_QUERY = 'prevSearch';

const DEFAULT_CONTEXT = {
  currentPage: DEFAULT_PAGE,
  pages: {
    pageNext: null,
    pagePrev: null,
  },
  updateCurrentPage: () => {},
  closeDetails: () => {},
  updatePages: () => {},
  resetUrl: () => {},
  query: '',
  updateQuery: () => {},
  toggleTheme: () => {},
  isDefaultTheme: true,
  currentTheme: '',
};

export const AppContext = createContext<AppContextType>(DEFAULT_CONTEXT);

export const APP_ROUTES = {
  notFound: '*',
  home: '/',
  about: 'about',
  page: 'page',
  details: 'details',
};

export const BLACK = '#000000';
export const WHITE = '#ffffff';
export const DARK = '#2c2d32';
export const SIZE_IMG = 500;
