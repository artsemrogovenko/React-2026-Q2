'use client';
import './App.css';

import { AppContext, FLEX_STYLE_ROUNDED, testError } from './constants.ts';
import { Header } from './components/Header.tsx';
import { ErrorButton } from './components/ErrorButton.tsx';
import { useContext, useEffect, useState } from 'react';
import { FavoritesModal } from './components/FavoritesModal.tsx';

function App({ children }: { children?: React.ReactNode }) {
  const [fall, setFall] = useState<boolean>(false);
  const throwError = () => setFall(true);
  if (fall) testError();

  const context = useContext(AppContext);
  useEffect(() => {
    if (context.isDefaultTheme) {
      document.body.classList.remove('dark');
    } else {
      document.body.classList.add('dark');
    }
  }, [context.isDefaultTheme]);

  return (
    <div id="App">
      <div
        className={`${FLEX_STYLE_ROUNDED} flex-col w-full min-w-2xl mx-auto gap-[20px] items-center`}
      >
        <Header />
        {children}
        <FavoritesModal />
        <ErrorButton onClick={throwError} />
      </div>
    </div>
  );
}

export default App;
