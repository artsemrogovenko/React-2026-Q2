import './App.css';
import { AppContext, FLEX_STYLE_ROUNDED, testError } from './constants';
import { Header } from './components/Header';
import { ErrorButton } from './components/ErrorButton';
import { useContext, useEffect, useState } from 'react';
import { FavoritesModal } from './components/FavoritesModal';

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
