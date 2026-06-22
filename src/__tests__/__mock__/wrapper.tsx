import { ErrorBoundary } from '../../components/components/ErrorBoundary';
import { MemoryRouter } from 'react-router';
import { AppProvider } from '../../components/AppContext.tsx';
import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store as realstore } from '../../components/store/store';
import messages from '../../../messages/en.json';
import { NextIntlClientProvider } from 'next-intl';

export const Wrapper = ({ children }: { children: ReactNode }) => (
  <ErrorBoundary>
    <NextIntlClientProvider locale="en" messages={messages}>
      {children}
    </NextIntlClientProvider>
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
