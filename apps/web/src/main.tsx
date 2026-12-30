import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import './fontit.css';
import './styles.css';
import { t } from './i18n/fi.ts';
import './lib/animaatiot.ts';
import { Home } from './Home.tsx';
import { Avautuu } from './components/Avautuu.tsx';
import { Turva } from './components/Turva.tsx';
import { kuunteleVanhaaVersiota, tarkistaVersio } from './lib/versio.ts';

kuunteleVanhaaVersiota();
void tarkistaVersio();

// hostin koodi (moottori, QR) ladataan vain /host-sivulla → pelaajan paketti pysyy pienenä
const HostApp = lazy(() => import('./host/HostApp.tsx'));
const PlayApp = lazy(() => import('./play/PlayApp.tsx'));
const Tietosuoja = lazy(() => import('./Tietosuoja.tsx'));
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
  // jokaisella sivulla on oma nimi: välilehdet ja ruudunlukija erottavat ne toisistaan
  const [nimi, page] = path.startsWith('/host') ? [t.sivut.host, <HostApp />]
    : path.startsWith('/play') ? [t.sivut.play, <PlayApp />]
    : path.startsWith('/kokeile') ? [t.kokeile.otsikko, <Kokeile />]
    : path.startsWith('/tietosuoja') ? [t.tietosuoja.linkki, <Tietosuoja />]
    : [null, <Home avaa={avaa} />];
  useEffect(() => {
    document.title = nimi ? `${nimi} | ${t.appName}` : t.appName;
  }, [nimi]);
  return (
    <MotionConfig reducedMotion="user">
      <Turva><Suspense fallback={<Avautuu />}>{page}</Suspense></Turva>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
