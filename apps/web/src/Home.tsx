import { useEffect, useState, type MouseEvent } from 'react';
import { t } from './i18n/fi.ts';
import { normalizeCode } from './lib/room.ts';
import { Button } from './components/ui.tsx';
import { Maisema } from './leiri/maisema.tsx';
import { Logo } from './components/Logo.tsx';

const esilataa = () => void import('./host/HostApp.tsx').catch(() => {});

export function Home({ avaa }: { avaa: (osoite: string) => void }) {
  // isolla näytöllä seuraava askel on isännöinti: sen koodi haetaan valmiiksi, kun etusivu on näkyvissä
  useEffect(() => {
    if (window.innerWidth < 900) return;
    const id = setTimeout(esilataa, 300);
    return () => clearTimeout(id);
  }, []);
  // sivu vaihtuu lataamatta kaikkea alusta
  const siirry = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    avaa(e.currentTarget.pathname);
  };
  const [code, setCode] = useState('');
  return (
    <main className="relative isolate mx-auto flex min-h-full max-w-md flex-col justify-center gap-8 px-4 py-10">
      <div className="fixed inset-0 -z-10"><Maisema id="leiri" himmea={0.2} /></div>
      <header className="flex flex-col items-center text-center">
        <Logo className="mb-2 h-36 w-auto" />
        <h1 className="varjo font-display text-[clamp(2rem,9.6vw,3rem)] leading-tight font-extrabold">{t.appName}</h1>
        <p className="varjo mt-3 font-medium text-white/90">{t.tagline}</p>
      </header>
      {/* liittyminen ja isännöinti ovat yhtä tavallisia, joten napit ovat samankokoiset */}
      <div className="lasi flex flex-col gap-3 p-5">
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          location.href = `/play?code=${normalizeCode(code)}${location.search.includes('devPlayer') ? '&' + location.search.slice(1) : ''}`;
        }}
      >
        <label className="text-sm font-semibold text-white/70" htmlFor="code">
          {t.join.code}
        </label>
        <input
          id="code"
          value={code}
          onChange={(e) => setCode(normalizeCode(e.target.value))}
          placeholder="ABCD"
          autoCapitalize="characters"
          autoComplete="off"
          className="h-16 rounded-xl bg-white px-4 text-center text-4xl font-black tracking-[0.4em] text-ink uppercase"
        />
        <Button type="submit" disabled={code.length !== 4} className="min-h-14 text-xl">
          {t.home.join}
        </Button>
      </form>
        <div className="mt-2 flex flex-col gap-2 border-t border-white/15 pt-5 text-center">
          <a href="/host" onClick={siirry} onPointerEnter={esilataa} onTouchStart={esilataa} onFocus={esilataa} className="flex min-h-14 items-center justify-center rounded-lg bg-accent px-4 text-xl font-semibold text-ink transition hover:brightness-105 active:scale-95">
            {t.home.host}
          </a>
          <p className="text-sm text-white/75">{t.home.hostHint}</p>
        </div>
      </div>
      <p className="varjo text-center text-xs text-white/75">Siluettikuvat: game-icons.net (CC BY 3.0)</p>
    </main>
  );
}
