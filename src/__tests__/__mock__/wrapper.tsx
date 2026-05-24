import { ErrorBoundary } from '../../components/ErrorBoundary';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { AppProvider } from '../../AppContext';
import type { ReactNode } from 'react';
import { vi } from 'vitest';
import type { AppContextType } from '../../app-types';
import { AppContext } from '../../constants';
import { Provider } from 'react-redux';
import { store } from '../../store/store';

export const Wrapper = ({
  children,
  basename = '',
}: {
  children: ReactNode;
  basename?: string;
}) => (
  <ErrorBoundary>
    <BrowserRouter basename={basename}>
      <AppProvider>
        <Provider store={store}>
          <AppProvider>{children}</AppProvider>
        </Provider>
      </AppProvider>
    </BrowserRouter>
  </ErrorBoundary>
);

export const defaultContextValue: AppContextType = {
  currentPage: 1,
  character: undefined,
  pages: { pageNext: null, pagePrev: null },
  updateCurrentPage: vi.fn(),
  updateCharacter: vi.fn(),
  closeDetails: vi.fn(),
  updatePages: vi.fn(),
  resetUrl: vi.fn(),
  query: '',
  updateQuery: vi.fn(),
};

export const RenderWithContext = ({
  children,
  contextValue = {},
  initialEntries = ['/'],
  basename = '/',
}: {
  children: React.ReactNode;
  contextValue?: Partial<AppContextType>;
  initialEntries?: string[];
  basename?: string;
}) => {
  const mockContext = { ...defaultContextValue, ...contextValue };

  return (
    <MemoryRouter basename={basename} initialEntries={initialEntries}>
      <AppContext.Provider value={mockContext}>{children}</AppContext.Provider>
    </MemoryRouter>
  );
};
