import logo from '../assets/logo.webp';
import { t } from '../i18n/fi.ts';
import { useIlta } from '../leiri/ilta.ts';

const kuva = 'select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]';

/** Pelin logo: keltainen talo punaisella katolla. */
export function Logo({ className = 'h-16 w-auto', nimi = false }: { className?: string; nimi?: boolean }) {
  return <img src={logo} alt={nimi ? t.appName : ''} draggable={false} className={`${kuva} ${className}`} />;
}

/** Ikkunoiden lasit kuvassa (1280 × 854): [x, y, leveys, korkeus]. Ryhmät syttyvät järjestyksessä illan mittaan. */
const IKKUNAT: readonly (readonly (readonly [number, number, number, number])[])[] = [
  [[92, 414, 28, 103], [131, 414, 28, 103], [168, 414, 29, 103], [207, 414, 28, 103]],
  [[367, 413, 40, 34], [367, 453, 40, 60]],
  [[1050, 414, 27, 104], [1088, 414, 27, 104], [1125, 414, 28, 104], [1162, 414, 26, 104]],
  [[564, 129, 34, 39], [603, 129, 34, 39], [643, 129, 34, 39], [683, 129, 34, 39]],
  [[891, 410, 30, 37], [891, 453, 30, 56]],
  [[531, 427, 19, 73], [567, 427, 20, 73], [703, 427, 23, 73], [743, 427, 14, 73]],
];
/** Logo aulassa ja etusivulla: ikkunoihin syttyy valo sitä mukaa kuin ilta pimenee. */
export function ElavaLogo({ className = 'h-16' }: { className?: string }) {
  const { hamara } = useIlta();
  const palaa = Math.ceil(hamara * IKKUNAT.length);
  return (
    <span className={`relative inline-block aspect-[640/427] shrink-0 ${className}`}>
      {/* seinä hämärtyy maiseman mukana, jotta ikkunoiden valo erottuu */}
      <span className="block h-full w-full" style={hamara ? { filter: `brightness(${1 - hamara * 0.36}) saturate(${1 - hamara * 0.18})` } : undefined}><img src={logo} alt="" draggable={false} className={`${kuva} h-full w-full`} /></span>
      <svg viewBox="0 0 1280 854" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="ikkunavalo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#ffbe55" /></linearGradient>
          <radialGradient id="ikkunahehku"><stop offset="0" stopColor="#ffd27a" stopOpacity=".6" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
        </defs>
        {IKKUNAT.map((lasit, i) => {
          const [x0, x1] = [Math.min(...lasit.map((l) => l[0])), Math.max(...lasit.map((l) => l[0] + l[2]))];
          const [y0, y1] = [Math.min(...lasit.map((l) => l[1])), Math.max(...lasit.map((l) => l[1] + l[3]))];
          return (
            <g key={i} className="ikkunavalo" opacity={i < palaa ? 1 : 0}>
              <ellipse cx={(x0 + x1) / 2} cy={(y0 + y1) / 2} rx={(x1 - x0) * 0.62 + 46} ry={(y1 - y0) * 0.62 + 46} fill="url(#ikkunahehku)" />
              {lasit.map(([x, y, w, h]) => <rect key={x + y} x={x} y={y} width={w} height={h} fill="url(#ikkunavalo)" opacity=".92" />)}
            </g>
          );
        })}
      </svg>
    </span>
  );
}
