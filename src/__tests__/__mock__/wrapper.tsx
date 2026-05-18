import { ErrorBoundary } from '../../components/ErrorBoundary';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { AppProvider } from '../../AppContext';
import type { ReactNode } from 'react';
import { vi } from 'vitest';
import type { AppContextType } from '../../app-types';
import { AppContext } from '../../constants';

export const Wrapper = ({ children }: { children: ReactNode }) => (
  <ErrorBoundary>
    <BrowserRouter>
      <AppProvider>{children}</AppProvider>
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
