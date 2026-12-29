import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { t } from './i18n/fi.ts';
import { normalizeCode } from './lib/room.ts';
import { Button } from './components/ui.tsx';
import { Maisema } from './leiri/maisema.tsx';
import { ElavaLogo } from './components/Logo.tsx';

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
  const [puuttuu, setPuuttuu] = useState(false);
  const kentta = useRef<HTMLInputElement>(null);
  return (
    <main className="relative isolate mx-auto flex min-h-full max-w-md flex-col justify-center gap-8 px-4 py-10">
      <div className="fixed inset-0 -z-10">
        <Maisema id="leiri" himmea={0.2} />
        {/* tekstin takana kuva tummuu pehmeästi, reunoilla se jää valoisaksi */}
        <div className="absolute inset-y-0 left-1/2 w-[60rem] max-w-[220vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(6_18_28/.82),rgb(6_18_28/.62)_45%,transparent)]" />
      </div>
      <header className="flex flex-col items-center text-center">
        <ElavaLogo className="mb-2 h-36" />
        <h1 className="varjo font-display text-[clamp(2rem,9.6vw,3rem)] leading-tight font-extrabold">{t.appName}</h1>
        <p className="varjo mt-3 font-medium text-white/90">{t.tagline}</p>
      </header>
      {/* liittyminen ja isännöinti ovat yhtä tavallisia, joten napit ovat samankokoiset */}
      <div className="lasi flex flex-col gap-3 p-5">
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (code.length !== 4) {
            setPuuttuu(true);
            kentta.current?.focus();
            return;
          }
          location.href = `/play?code=${normalizeCode(code)}${location.search.includes('devPlayer') ? '&' + location.search.slice(1) : ''}`;
        }}
      >
        <label className="text-sm font-semibold text-white/85" htmlFor="code">
          {t.join.code}
        </label>
        <input
          id="code"
          ref={kentta}
          value={code}
          onChange={(e) => {
            setCode(normalizeCode(e.target.value));
            setPuuttuu(false);
          }}
          placeholder="ABCD"
          autoCapitalize="characters"
          autoComplete="off"
          className="h-16 rounded-xl bg-white px-4 text-center text-4xl font-black tracking-[0.4em] text-ink uppercase"
        />
        {puuttuu && <p role="alert" className="rounded-xl bg-accent2 p-3 font-bold text-ink">{t.join.codeRequired}</p>}
        <Button type="submit" className="min-h-14 text-xl">
          {t.home.join}
        </Button>
      </form>
        <div className="mt-2 flex flex-col gap-2 border-t border-white/15 pt-5 text-center">
          <a href="/host" onClick={siirry} onPointerEnter={esilataa} onTouchStart={esilataa} onFocus={esilataa} className="flex min-h-14 items-center justify-center rounded-lg bg-accent px-4 text-xl font-semibold text-ink transition hover:brightness-105 active:scale-95">
            {t.home.host}
          </a>
          <p className="text-sm text-white/75">{t.home.hostHint}</p>
          <a href="/host?jatka=1" className="py-1.5 text-sm font-bold text-white underline underline-offset-4">{t.siirto.linkki}</a>
        </div>
      </div>
      <p className="varjo text-center text-sm text-white/90"><a href="/tietosuoja" className="inline-block py-2 font-bold underline underline-offset-4">{t.tietosuoja.linkki}</a><span className="block">Siluettikuvat: game-icons.net (CC BY 3.0)</span></p>
    </main>
  );
}
