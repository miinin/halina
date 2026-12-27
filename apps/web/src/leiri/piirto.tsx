import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { pakkaa, pura, type Veto } from '@halina/engine';
import { Nappi } from './osat.tsx';

const VARIT = ['#1c1c1c', '#e0392f', '#f08a24', '#f2c71f', '#3a9d4c', '#2f78d0', '#8a4fc0', '#8a5a35'];
const VARINIMET = ['musta', 'punainen', 'oranssi', 'keltainen', 'vihreä', 'sininen', 'violetti', 'ruskea'];
const PAPERI = '#fffaf0';
const LEVEYS = { ohut: 6, paksu: 18 };

/** Piirroksen koordinaatit ovat 0–255. Kuva piirretään kaikissa laitteissa samankokoiselle pohjalle, jotta täyttö osuu samaan. */
const M = 3;
const KOKO = 255 * M;

const rgba = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Täyttää yhtenäisen alueen. Viivan pehmeä reuna saa hieman poiketa, eikä viivan viereen jää vaaleaa rajaa. */
function tayta(x: CanvasRenderingContext2D, [px, py]: [number, number], vari: string) {
  const kuva = x.getImageData(0, 0, KOKO, KOKO);
  const d = kuva.data;
  const alku = Math.min(KOKO - 1, py * M) * KOKO + Math.min(KOKO - 1, px * M);
  const [r0, g0, b0] = [d[alku * 4], d[alku * 4 + 1], d[alku * 4 + 2]];
  const sama = (i: number) => Math.abs(d[i * 4] - r0) + Math.abs(d[i * 4 + 1] - g0) + Math.abs(d[i * 4 + 2] - b0) < 90;
  const alue = new Uint8Array(KOKO * KOKO);
  const pino = [alku];
  alue[alku] = 1;
  while (pino.length) {
    const i = pino.pop()!;
    const sx = i % KOKO;
    for (const j of [sx > 0 ? i - 1 : -1, sx < KOKO - 1 ? i + 1 : -1, i - KOKO, i + KOKO]) {
      if (j < 0 || j >= alue.length || alue[j] || !sama(j)) continue;
      alue[j] = 1;
      pino.push(j);
    }
  }
  const [r, g, b] = rgba(vari);
  for (let i = 0; i < alue.length; i++) {
    const sx = i % KOKO;
    if (!alue[i] && !(sx > 0 && alue[i - 1]) && !(sx < KOKO - 1 && alue[i + 1]) && !alue[i - KOKO] && !alue[i + KOKO]) continue;
    d[i * 4] = r;
    d[i * 4 + 1] = g;
    d[i * 4 + 2] = b;
    d[i * 4 + 3] = 255;
  }
  x.putImageData(kuva, 0, 0);
}

function piirraVeto(x: CanvasRenderingContext2D, v: Veto) {
  if (v.t === 'taytto') return tayta(x, v.p[0], VARIT[v.c]);
  x.strokeStyle = x.fillStyle = VARIT[v.c];
  x.lineWidth = LEVEYS[v.t ?? 'ohut'] * M;
  x.lineCap = x.lineJoin = 'round';
  x.beginPath();
  if (v.p.length === 1) {
    x.arc(v.p[0][0] * M, v.p[0][1] * M, x.lineWidth / 2, 0, 2 * Math.PI);
    return x.fill();
  }
  v.p.forEach(([a, b], i) => (i ? x.lineTo(a * M, b * M) : x.moveTo(a * M, b * M)));
  x.stroke();
}

/** Vedot kankaalla. Uusi veto piirretään entisten päälle, ja vasta kumoaminen aloittaa alusta. */
function Kangas({ vedot, className = '', style }: { vedot: Veto[]; className?: string; style?: CSSProperties }) {
  const kangas = useRef<HTMLCanvasElement>(null);
  const valmiit = useRef<Veto[]>([]);
  useLayoutEffect(() => {
    const x = kangas.current?.getContext('2d', { willReadFrequently: true });
    if (!x) return;
    const jatkuu = valmiit.current.length > 0 && valmiit.current.every((v, i) => vedot[i] === v);
    if (!jatkuu) {
      x.fillStyle = PAPERI;
      x.fillRect(0, 0, KOKO, KOKO);
    }
    vedot.slice(jatkuu ? valmiit.current.length : 0).forEach((v) => piirraVeto(x, v));
    valmiit.current = vedot;
  }, [vedot]);
  return <canvas ref={kangas} width={KOKO} height={KOKO} className={className} style={style} aria-hidden />;
}

export function Piirros({ kuva, className = '', style }: { kuva: string; className?: string; style?: CSSProperties }) {
  const [vedot, setVedot] = useState(() => pura(kuva));
  const edellinen = useRef(kuva);
  useEffect(() => {
    if (edellinen.current === kuva) return;
    edellinen.current = kuva;
    setVedot(pura(kuva));
  }, [kuva]);
  return (
    <span role="img" aria-label="Piirros" className={`grid place-items-center overflow-hidden rounded-xl bg-[#fffaf0] ${className}`} style={style}>
      <Kangas vedot={vedot} className="h-full min-h-0 w-full min-w-0 object-contain" />
    </span>
  );
}

type Tyokalu = 'ohut' | 'paksu' | 'taytto';
const TYOKALUT: { id: Tyokalu; nimi: string }[] = [{ id: 'ohut', nimi: 'Ohut' }, { id: 'paksu', nimi: 'Paksu' }, { id: 'taytto', nimi: 'Täytä' }];
const TyokaluKuva = ({ id, vari }: { id: Tyokalu; vari: string }) => (
  <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0 rounded-md bg-[#fffaf0]" aria-hidden>
    {id === 'taytto'
      ? <><rect x="5" y="5" width="22" height="22" rx="4" fill={vari} /><rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="#1c1c1c" strokeWidth="2.5" /></>
      : <path d="M6 22C11 6 19 26 26 10" fill="none" stroke={vari} strokeWidth={id === 'ohut' ? 3 : 9} strokeLinecap="round" />}
  </svg>
);

/** Sormella piirrettävä alue: kahdeksan väriä, ohut ja paksu kynä, täyttö, kumoa ja tyhjennä. */
export function Piirtoalusta({ onSend, disabled, sent }: { onSend: (kuva: string) => void; disabled: boolean; sent: boolean }) {
  const [vedot, setVedot] = useState<Veto[]>([]);
  /** kesken oleva veto näkyy kankaan päällä, kunnes sormi nousee */
  const [kesken, setKesken] = useState<Veto | null>(null);
  const kesk = useRef<Veto | null>(null);
  const [vari, setVari] = useState(0);
  const [kalu, setKalu] = useState<Tyokalu>('ohut');
  const svg = useRef<SVGSVGElement>(null);
  // Hiirellä selain voi tulkita piirtämisen tekstin tai kuvan raahaamiseksi, mikä katkaisee viivan heti alkuun.
  // Reactin omat kuuntelijat eivät riitä, koska osa selaimista päättää raahauksesta jo ennen niitä.
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const esta = (e: Event) => {
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
    };
    const tapahtumat = ['mousedown', 'dragstart', 'selectstart'] as const;
    tapahtumat.forEach((t) => el.addEventListener(t, esta));
    // Kosketus: osa selaimista (etenkin iPhone) ei noudata touch-action-tyyliä SVG:ssä, vaan aloittaa
    // sivun vierityksen ja peruu piirtovedon, jolloin kuvaan jää vain pisteitä. Ei-passiivinen
    // kuuntelija estää vierityksen ja zoomauksen varmasti, eikä pointer-tapahtumia peruta.
    const kosketus = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    el.addEventListener('touchstart', kosketus, { passive: false });
    el.addEventListener('touchmove', kosketus, { passive: false });
    return () => {
      tapahtumat.forEach((t) => el.removeEventListener(t, esta));
      el.removeEventListener('touchstart', kosketus);
      el.removeEventListener('touchmove', kosketus);
    };
  }, []);
  const at = (e: { clientX: number; clientY: number }): [number, number] => {
    const b = svg.current!.getBoundingClientRect();
    const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
    return [f((e.clientX - b.left) / b.width), f((e.clientY - b.top) / b.height)];
  };
  const aseta = (v: Veto | null) => {
    kesk.current = v;
    setKesken(v);
  };
  const paata = () => {
    const v = kesk.current;
    if (!v) return;
    aseta(null);
    setVedot((x) => [...x, v]);
  };
  const taynna = pakkaa(kesken ? [...vedot, kesken] : vedot).length > 11_500;
  return (
    <div className="flex flex-col gap-3 matala:gap-1.5">
      {/* alusta on neliö, mutta matalassa ruudussa niin pieni, että värit ja napit mahtuvat sen alle */}
      <div className={`relative mx-auto aspect-square w-full max-w-[max(10rem,calc(100dvh-27rem))] overflow-hidden rounded-xl shadow-xl matala:max-w-[max(10rem,calc(100dvh-24.5rem))] ${disabled ? 'opacity-60' : ''}`}>
        <Kangas vedot={vedot} className="absolute inset-0 h-full w-full" />
        <svg
          ref={svg}
          viewBox="0 0 255 255"
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none overscroll-contain select-none [-webkit-touch-callout:none] [-webkit-user-select:none]"
          data-testid="piirtoalusta"
          data-pisteita={(kesken ?? vedot.at(-1))?.p.length ?? 0}
          role="img"
          aria-label="Piirtoalue"
          onPointerDown={(e) => {
            if (disabled || taynna || e.button !== 0) return;
            e.preventDefault();
            window.getSelection()?.removeAllRanges();
            const p = at(e);
            if (kalu === 'taytto') return setVedot((v) => [...v, { c: vari, p: [p], t: 'taytto' }]);
            e.currentTarget.setPointerCapture(e.pointerId);
            aseta({ c: vari, p: [p], ...(kalu === 'paksu' ? { t: 'paksu' as const } : {}) });
          }}
          onPointerMove={(e) => {
            const v = kesk.current;
            if (!v || taynna) return;
            // nopeassa vedossa selain niputtaa liikkeitä: otetaan välipisteetkin, jotta viiva pysyy pyöreänä
            const liikkeet = e.nativeEvent.getCoalescedEvents?.() ?? [];
            const p = [...v.p];
            for (const x of (liikkeet.length ? liikkeet : [e.nativeEvent]).map(at)) {
              const q = p[p.length - 1];
              if (Math.hypot(x[0] - q[0], x[1] - q[1]) >= 3) p.push(x);
            }
            if (p.length > v.p.length) aseta({ ...v, p });
          }}
          onLostPointerCapture={paata}
          onPointerUp={paata}
          onPointerCancel={paata}
        >
          {kesken && <polyline points={(kesken.p.length === 1 ? [kesken.p[0], kesken.p[0]] : kesken.p).map((p) => p.join(',')).join(' ')} fill="none" stroke={VARIT[kesken.c]} strokeWidth={LEVEYS[kesken.t === 'paksu' ? 'paksu' : 'ohut']} strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      </div>
      <div className="grid grid-cols-8 gap-1.5">
        {VARIT.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-label={VARINIMET[i]}
            aria-pressed={vari === i}
            onClick={() => setVari(i)}
            className={`aspect-square w-full max-w-10 justify-self-center rounded-full border-4 matala:max-w-8 ${vari === i ? 'border-white' : 'border-white/15'}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <div role="radiogroup" aria-label="Työkalu" className="grid grid-cols-3 gap-1 rounded-xl bg-black/35 p-1">
        {TYOKALUT.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={kalu === x.id} onClick={() => setKalu(x.id)} className={`flex min-h-10 items-center justify-center gap-2 rounded-lg font-bold matala:min-h-9 ${kalu === x.id ? 'bg-paperi text-muste' : 'text-white/90'}`}>
            <TyokaluKuva id={x.id} vari={VARIT[vari]} />{x.nimi}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-2">
        <Nappi disabled={disabled || !vedot.length} onClick={() => setVedot((v) => v.slice(0, -1))} className="!px-1 !text-base">Kumoa</Nappi>
        <Nappi disabled={disabled || !vedot.length} onClick={() => setVedot([])} className="!px-1 !text-base">Tyhjennä</Nappi>
        <Nappi paa disabled={disabled || !vedot.length} onClick={() => onSend(pakkaa(vedot))} className="!px-1">{sent ? 'Uudelleen' : 'Valmis!'}</Nappi>
      </div>
    </div>
  );
}
