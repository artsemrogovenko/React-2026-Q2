import { ErrorBoundary } from '../../components/components/ErrorBoundary';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { AppProvider } from '../../components/AppContext.tsx';
import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store as realstore, store } from '../../components/store/store';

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

export const RenderWithContext = ({
  children,
  initialEntries = ['/'],
  basename = '/',
  testStore = realstore,
}: {
  children: React.ReactNode;
  initialEntries?: string[];
  basename?: string;
  testStore?: typeof realstore;
}) => {
  return (
    <ErrorBoundary>
      <MemoryRouter basename={basename} initialEntries={initialEntries}>
        <AppProvider>
          <Provider store={testStore}>
            <AppProvider>{children}</AppProvider>
          </Provider>
        </AppProvider>
      </MemoryRouter>
    </ErrorBoundary>
  );
};
