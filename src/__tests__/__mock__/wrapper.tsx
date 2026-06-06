import { ErrorBoundary } from '../../components/ErrorBoundary';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { AppProvider } from '../../AppContext';
import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store as realstore, store } from '../../store/store';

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
