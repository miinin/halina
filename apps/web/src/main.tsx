import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import './styles.css';
import './lib/animaatiot.ts';
import { Home } from './Home.tsx';
import { Avautuu } from './components/Avautuu.tsx';
import { kuunteleVanhaaVersiota, tarkistaVersio } from './lib/versio.ts';

kuunteleVanhaaVersiota();
void tarkistaVersio();

// hostin koodi (moottori, QR) ladataan vain /host-sivulla → pelaajan paketti pysyy pienenä
const HostApp = lazy(() => import('./host/HostApp.tsx'));
const PlayApp = lazy(() => import('./play/PlayApp.tsx'));
const Kokeile = lazy(() => import('./kokeile/Kokeile.tsx').then((m) => ({ default: () => <m.Kokeile /> })));

function App() {
  const [, paivita] = useState(0);
  useEffect(() => {
    const takaisin = () => location.reload();
    window.addEventListener('popstate', takaisin);
    return () => window.removeEventListener('popstate', takaisin);
  }, []);
  const avaa = (osoite: string) => {
    history.pushState(null, '', osoite);
    window.scrollTo(0, 0);
    paivita((x) => x + 1);
  };
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const page = path.startsWith('/host') ? <HostApp /> : path.startsWith('/play') ? <PlayApp /> : path.startsWith('/kokeile') ? <Kokeile /> : <Home avaa={avaa} />;
  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<Avautuu />}>{page}</Suspense>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
