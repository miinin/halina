import { memo, useId } from 'react';
import { omaKuva } from './kuvat.tsx';

/**
 * Kummitusmökin kuvat: pimeä hirsieteinen, kummitus, ulko-ovi, este ja hiipijät.
 * Käyttäjän omat kuvat (kansio kummitusmokki/) korvaavat piirroksen, kun ne ovat olemassa.
 */
type Kuva = 'tausta' | 'ovi' | 'ovi-auki' | 'kummitus' | 'este' | 'hahmo' | 'hahmo-asu' | 'hahmo-pelkaa' | 'hahmo-pelkaa-asu';
const tiedostot = import.meta.glob('./kummitusmokki/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const oma = (n: Kuva): string | undefined => tiedostot[`./kummitusmokki/${n}.webp`];
const OmaKuva = ({ src }: { src: string }) => <img src={src} alt="" draggable={false} className="block h-full w-auto max-w-none" />;

const W = 1280;
const toista = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

/** Kuutamoinen ikkuna, jonka takana on metsä. */
const Ikkuna = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 118)`}>
    <rect x="-20" y="-20" width="190" height="262" rx="6" fill="#0d0a0c" />
    <rect width="150" height="222" fill="url(#km-yo)" />
    <circle cx="98" cy="58" r="60" fill="url(#km-kuu)" /><circle cx="98" cy="58" r="21" fill="#f5f1dc" /><circle cx="91" cy="53" r="4" fill="#d9d5bd" /><circle cx="104" cy="65" r="3" fill="#d9d5bd" />
    <path d="M0 222V168l10-20 9 18 9-34 12 38 9-20 12 26 13-46 14 48 10-22 10 24 11-38 12 40 9-18 10 22V222Z" fill="#0b1720" />
    <path d="M150 20C118 44 96 40 70 74M112 42 104 84M92 52 66 48" fill="none" stroke="#0b1720" strokeWidth="5" strokeLinecap="round" />
    <path d="M75 0V222M0 104H150" stroke="#3b2719" strokeWidth="10" /><path d="M71 0V222M0 100H150" stroke="#6b4a30" strokeWidth="2" />
    <rect x="-7" y="-7" width="164" height="236" fill="none" stroke="#4a3120" strokeWidth="15" /><rect x="-13" y="-13" width="176" height="248" fill="none" stroke="#775236" strokeWidth="2.5" />
    <path d="M-28 236H178V252H-28Z" fill="#5a3c27" /><path d="M-28 236H178" stroke="#8d6443" strokeWidth="3" />
    <path d="M-26-24H56C50 40 34 74 8 104 12 150 2 190-6 226H-26Z" fill="url(#km-verho)" /><path d="M176-24H112C116 30 128 70 150 96 146 150 154 196 158 230H176Z" fill="url(#km-verho)" />
    <path d="M-10-24C-8 60-18 130-16 226M22-24C18 30 4 70-6 96M160-24C158 60 166 130 166 226" stroke="#170c14" strokeWidth="3" fill="none" opacity=".7" />
    <path d="M-40-28H190" stroke="#8d6443" strokeWidth="8" strokeLinecap="round" />
  </g>
);

/** Muotokuva, jonka silmät hehkuvat ja välillä räpsähtävät. */
const Muotokuva = ({ x, kulma, rouva }: { x: number; kulma: number; rouva?: boolean }) => (
  <g transform={`translate(${x} 96) rotate(${kulma} 55 0)`}>
    <path d="M10 6 55-34 100 6" fill="none" stroke="#8d6443" strokeWidth="2" />
    <rect x="4" y="10" width="112" height="146" fill="#000" opacity=".45" />
    <rect width="110" height="144" rx="3" fill="url(#km-kulta)" /><rect x="7" y="7" width="96" height="130" fill="none" stroke="#3d2a10" strokeWidth="2" opacity=".7" /><rect x="13" y="13" width="84" height="118" fill="#121a1c" /><rect x="13" y="13" width="84" height="118" fill="url(#km-taulu)" />
    {rouva
      ? <><path d="M25 131c2-32 14-40 30-40s28 8 30 40z" fill="#3a2a3c" /><path d="M36 60c0-30 38-30 38 0 6 18 2 30-2 34H38c-4-4-8-16-2-34z" fill="#231a22" /><ellipse cx="55" cy="66" rx="14" ry="19" fill="#8f9a92" /><path d="M46 92h18l-9 12z" fill="#c9cdbd" /></>
      : <><path d="M22 131c2-30 16-38 33-38s31 8 33 38z" fill="#26333a" /><ellipse cx="55" cy="66" rx="16" ry="21" fill="#8f9a92" /><path d="M37 60c0-32 36-32 36 0-8-10-28-10-36 0z" fill="#20282b" /><path d="M41 76c4 20 24 20 28 0-6 6-22 6-28 0z" fill="#20282b" /></>}
    <g className="rapsahdys" fill="#ffd76a"><ellipse cx="49" cy="65" rx="3.4" ry="2.4" /><ellipse cx="61" cy="65" rx="3.4" ry="2.4" /></g>
  </g>
);

const Kynttila = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="190" fill="url(#km-liekki)" className="lepatus" />
    <path d="M-16 44H16L10 58H-10ZM-3 58H3V84H-3Z" fill="#4e3b22" /><path d="M-22 40H22V46H-22Z" fill="#9c7a3f" />
    <path d="M-8 4H8V40H-8Z" fill="#efe3c4" /><path d="M2 4H8V40H2Z" fill="#cdb98c" /><path d="M-8 4v14q4 6 4-4" fill="#fff6dd" />
    <path className="lepatus" d="M0-26C9-12 8 2 0 4-8 2-9-10 0-26Z" fill="#ffb347" /><path d="M0-12C4-5 4 2 0 3-4 2-4-5 0-12Z" fill="#fff2b8" />
  </g>
);

/** oksankohdat: paikka, hirsi ja koko */
const OKSAT = [[452, 1, 12], [705, 3, 9], [560, 6, 13], [812, 8, 10], [388, 8, 9], [1010, 7, 11], [262, 9, 8], [642, 1, 7]];
const LANKUT = [-1500, -1130, -830, -590, -390, -215, -65, 65, 215, 390, 590, 830, 1130, 1500];

/** Eteinen koko ruudulle, 1280 × 720. Keskiosa on rauhallinen, koska peli näytetään siinä. */
export const Eteinen = memo(function Eteinen() {
  const tausta = oma('tausta');
  if (tausta) return <image href={tausta} width={W} height="720" preserveAspectRatio="xMidYMax slice" />;
  return (
    <>
      <defs>
        <linearGradient id="km-hirsi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1518" /><stop offset=".16" stopColor="#6d5045" /><stop offset=".45" stopColor="#543d36" /><stop offset=".85" stopColor="#30221f" /><stop offset="1" stopColor="#0c090b" /></linearGradient>
        <linearGradient id="km-yo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12304a" /><stop offset="1" stopColor="#5f93ad" /></linearGradient>
        <linearGradient id="km-verho" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a1826" /><stop offset=".5" stopColor="#5b2436" /><stop offset="1" stopColor="#2a111c" /></linearGradient>
        <linearGradient id="km-kulta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c39a4c" /><stop offset=".5" stopColor="#7d5b26" /><stop offset="1" stopColor="#4a3414" /></linearGradient>
        <linearGradient id="km-lattia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1214" /><stop offset=".35" stopColor="#5d4034" /><stop offset="1" stopColor="#2a1b1a" /></linearGradient>
        <linearGradient id="km-katto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050406" /><stop offset="1" stopColor="#050406" stopOpacity="0" /></linearGradient>
        <radialGradient id="km-kuu"><stop offset="0" stopColor="#f5f1dc" stopOpacity=".7" /><stop offset="1" stopColor="#f5f1dc" stopOpacity="0" /></radialGradient>
        <radialGradient id="km-taulu"><stop offset="0" stopColor="#4a5d5a" stopOpacity=".7" /><stop offset="1" stopColor="#0b1011" stopOpacity=".2" /></radialGradient>
        <radialGradient id="km-liekki"><stop offset="0" stopColor="#ffb75a" stopOpacity=".5" /><stop offset=".3" stopColor="#ff9a3c" stopOpacity=".2" /><stop offset="1" stopColor="#ff8a2c" stopOpacity="0" /></radialGradient>
        <radialGradient id="km-kehys" cx=".5" cy=".48" r=".72"><stop offset=".45" stopColor="#04070b" stopOpacity="0" /><stop offset="1" stopColor="#04070b" stopOpacity=".72" /></radialGradient>
        <radialGradient id="km-sumu"><stop offset="0" stopColor="#a9c7d6" stopOpacity=".3" /><stop offset="1" stopColor="#a9c7d6" stopOpacity="0" /></radialGradient>
        <pattern id="km-seina" width={W} height="58" patternUnits="userSpaceOnUse"><rect width={W} height="58" fill="url(#km-hirsi)" /><path d="M0 22C200 16 340 30 560 22S980 14 1280 24M0 38C260 46 420 34 700 40S1100 44 1280 36" stroke="#1d1416" strokeWidth="2" fill="none" opacity=".55" /></pattern>
      </defs>
      <rect width={W} height="600" fill="url(#km-seina)" />
      <g fill="#1d1416" opacity=".55">{OKSAT.map(([x, y, r]) => <ellipse key={x} cx={x} cy={y * 58 + 29} rx={r} ry={r * 0.45} />)}</g>
      <rect width={W} height="600" fill="#1b4a6a" opacity=".16" />
      <path d="M44 330H228L420 600H90Z M1052 330H1236L1200 600H870Z" fill="#a9d3e8" opacity=".05" />
      <Ikkuna x={62} /><Ikkuna x={1068} />
      <Muotokuva x={276} kulma={-4} rouva /><Muotokuva x={894} kulma={5} />
      <Kynttila x={272} y={330} /><Kynttila x={1008} y={330} />
      {/* katto ja hirret */}
      <path d="M0 0H1280V34H0Z" fill="#1a1012" /><path d="M0 34H1280" stroke="#533a2c" strokeWidth="3" /><rect y="36" width={W} height="120" fill="url(#km-katto)" opacity=".8" />
      <g fill="none" stroke="#dfe9ee" strokeWidth="1.6" opacity=".45"><path d="M0 34 118 52M0 34 84 118M0 34 26 168M0 34 150 34M112 34Q92 52 100 50 78 66 70 100 44 104 20 140 8 132 0 138M70 34Q60 44 62 44 48 54 44 78 28 78 14 98" /><path d="M1280 34 1162 52M1280 34 1196 118M1280 34 1254 168M1168 34Q1188 52 1180 50 1202 66 1210 100 1236 104 1260 140 1272 132 1280 138M1210 34Q1220 44 1218 44 1232 54 1236 78 1252 78 1266 98" /></g>
      <g className="hamahakki"><path d="M1176 34V150" stroke="#dfe9ee" strokeWidth="1.4" opacity=".5" /><circle cx="1176" cy="158" r="8" fill="#050406" /><path d="M1168 154q-12-8-14 2M1168 160q-14 0-14 10M1184 154q12-8 14 2M1184 160q14 0 14 10" stroke="#050406" strokeWidth="2" fill="none" /></g>
      {/* lattia: lankut kaukaisuuteen */}
      <rect y="596" width={W} height="124" fill="url(#km-lattia)" />
      <g stroke="#120a0c" strokeWidth="3">{LANKUT.map((x) => <path key={x} d={`M${640 + x * 0.62} 596 ${640 + x * 1.25} 720`} />)}</g>
      <path d="M96 604H238L276 720H40Z M1042 604H1184L1240 720H1004Z" fill="#a9d3e8" opacity=".1" />
      <path d="M0 574H1280V598H0Z" fill="#33221e" /><path d="M0 574H1280" stroke="#6a4a38" strokeWidth="3" /><path d="M0 598H1280" stroke="#080506" strokeWidth="5" />
      <g className="sumu"><ellipse cx="300" cy="640" rx="420" ry="66" fill="url(#km-sumu)" /><ellipse cx="960" cy="668" rx="480" ry="74" fill="url(#km-sumu)" /></g>
      <rect width={W} height="720" fill="url(#km-kehys)" />
    </>
  );
});

/** Kummitus: hehku on väriliuku, joten sillä ei ole reunoja, joihin se leikkautuisi. */
export function Haamu({ className = '', nappaa = false }: { className?: string; /** syöksyy kädet levällään */ nappaa?: boolean }) {
  const id = useId();
  const src = (nappaa && omaKuva('kummitus-nappaa')) || oma('kummitus');
  if (src) return <span className={`haamu inline-grid place-items-center ${className}`}><img src={src} alt="" draggable={false} className="h-full w-full object-contain" /></span>;
  return (
    <span className={`haamu inline-block ${className}`}>
      <svg viewBox="0 0 120 130" className="h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}k`} x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#d3e8f4" /><stop offset="1" stopColor="#7fb0cc" stopOpacity=".45" /></linearGradient>
          <radialGradient id={`${id}h`}><stop offset="0" stopColor="#bfe6ff" stopOpacity=".55" /><stop offset=".6" stopColor="#8fd0f5" stopOpacity=".16" /><stop offset="1" stopColor="#8fd0f5" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="62" cy="62" r="88" fill={`url(#${id}h)`} />
        <path d="M66 6C40 5 27 27 25 54 23 82 14 98 2 112c14 2 20-3 26-8 0 10-3 16-8 22 14 0 21-8 26-16 3 8 4 12 2 18 11-3 17-11 20-19 5 5 8 9 9 15 9-6 12-15 12-23 6 2 10 4 14 9 4-18-2-32-3-52C98 28 90 7 66 6Z" fill={`url(#${id}k)`} />
        <path d="M34 60C22 62 12 54 8 44c-3 14 4 30 22 34zM96 62c10 0 18-8 20-20 7 14 0 32-18 38z" fill={`url(#${id}k)`} />
        <path d="M66 6C40 5 27 27 25 54 23 82 14 98 2 112c22-8 34-28 36-56C40 30 50 14 66 6Z" fill="#6fa3c2" opacity=".28" />
        <path d="M49 34c-8 0-11 8-9 16 2 7 7 9 11 7 6-3 7-10 6-16-1-4-4-7-8-7zM81 34c-6 0-9 5-9 12 0 8 4 12 9 11 6-1 9-7 8-13-1-6-4-10-8-10z" fill="#132534" />
        <circle cx="52" cy="42" r="3" fill="#bfe6ff" /><circle cx="83" cy="42" r="3" fill="#bfe6ff" />
        <path d="M56 70c6-6 20-6 24 0 3 9-1 23-10 24-10 0-16-14-14-24z" fill="#132534" /><path d="M60 88c4-5 12-5 16-1-2 5-5 7-8 7-4 0-6-2-8-6z" fill="#7d3546" />
        <path d="M40 30c4-5 10-6 14-4M74 26c5-2 10 0 13 4" stroke="#5f8ca8" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

/** Ulko-ovi. Auki ollessaan siitä näkyy yöllinen metsä. */
export function UlkoOvi({ auki }: { auki: boolean }) {
  const src = (auki && oma('ovi-auki')) || oma('ovi');
  if (src) return <OmaKuva src={src} />;
  return (
    <svg viewBox="0 0 120 160" className="block h-full w-auto overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="km-ovi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a5233" /><stop offset="1" stopColor="#4c3120" /></linearGradient>
        <linearGradient id="km-ulkona" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16395a" /><stop offset="1" stopColor="#8cc0d6" /></linearGradient>
      </defs>
      <path d="M4 160V44C4 14 30 2 60 2s56 12 56 42V160Z" fill="#1b1112" /><path d="M9 160V46C9 20 32 8 60 8s51 12 51 38V160Z" fill="#6b4a30" /><path d="M9 160V46C9 20 32 8 60 8s51 12 51 38V160" fill="none" stroke="#96694a" strokeWidth="2" />
      <path d="M20 160V48C20 28 38 18 60 18s40 10 40 30V160Z" fill="url(#km-ulkona)" />
      <circle cx="74" cy="46" r="10" fill="#f8f4df" /><path d="M20 160V118l9-22 9 24 8-34 11 38 9-22 10 26 8-30 9 28 7-14V160Z" fill="#0f2632" /><path d="M20 160V142C46 132 76 134 100 144V160Z" fill="#dbeaf1" />
      {auki ? (
        <path d="M20 160V48C20 40 24 33 30 28L44 44V163L20 160Z" fill="url(#km-ovi)" stroke="#1b1112" strokeWidth="2.5" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M20 160V48C20 28 38 18 60 18s40 10 40 30V160Z" fill="url(#km-ovi)" />
          <path d="M36 25V160M52 19V160M68 19V160M84 25V160" stroke="#2f1d13" strokeWidth="2.5" />
          <path d="M20 66H74M20 128H74" stroke="#1c1f23" strokeWidth="8" /><path d="M20 64H74M20 126H74" stroke="#5a6470" strokeWidth="1.6" /><g fill="#77828e">{[28, 44, 60, 71].map((x) => <g key={x}><circle cx={x} cy="66" r="1.8" /><circle cx={x} cy="128" r="1.8" /></g>)}</g>
          <path d="M60 34c8 0 12 5 12 11s-4 10-12 10-12-4-12-10 4-11 12-11z" fill="#1b1112" /><path d="M60 37c6 0 9 4 9 8s-3 7-9 7-9-3-9-7 3-8 9-8z" fill="#5f93ad" /><path d="M60 37V52M51 45H69" stroke="#1b1112" strokeWidth="2" />
          <circle cx="88" cy="98" r="7" fill="none" stroke="#c39a4c" strokeWidth="3" /><circle cx="88" cy="91" r="3" fill="#e4bf72" />
        </>
      )}
      <path d="M0 156H120V164H0Z" fill="#33221e" />
    </svg>
  );
}

/** Lukittu lautaeste, joka katoaa, kun ulko-ovi aukeaa. */
export function Este() {
  const src = oma('este');
  if (src) return <OmaKuva src={src} />;
  return (
    <svg viewBox="0 0 90 130" className="block h-full w-auto overflow-visible" aria-hidden stroke="#1b1112" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M12 18H24V130H12ZM66 18H78V130H66Z" fill="#5a3c27" /><path d="M12 18 18 8 24 18ZM66 18 72 8 78 18Z" fill="#7a5233" />
      <path d="M2 36 84 50 82 64 0 50Z" fill="#80583a" /><path d="M86 62 4 82 7 96 89 76Z" fill="#6b4a30" /><path d="M2 98 86 106 85 119 1 111Z" fill="#80583a" />
      <path d="M34 66V58a11 11 0 0 1 22 0V66" fill="none" stroke="#1b1112" strokeWidth="9" /><path d="M34 66V58a11 11 0 0 1 22 0V66" fill="none" stroke="#aab4bd" strokeWidth="4.5" />
      <rect x="27" y="64" width="36" height="30" rx="5" fill="#d8a94a" /><path d="M29 90H61" stroke="#8d6a26" strokeWidth="3" /><path d="M45 73a4 4 0 0 1 2 7l2 7h-8l2-7a4 4 0 0 1 2-7z" fill="#1b1112" stroke="none" />
    </svg>
  );
}

/** Yöpaitainen hiiviskelijä tiimin värissä, lyhty kädessä. */
export function Hiipija({ color, pelkaa }: { color: string; pelkaa: boolean }) {
  const id = useId();
  const kuva = oma(pelkaa ? 'hahmo-pelkaa' : 'hahmo');
  const asu = oma(pelkaa ? 'hahmo-pelkaa-asu' : 'hahmo-asu');
  if (kuva && asu) {
    const maski = `url("${asu}") center / 100% 100% no-repeat`;
    return (
      <span aria-hidden className="relative isolate block h-full" style={{ aspectRatio: '410 / 560' }}>
        <span className="absolute -bottom-[2%] left-[6%] h-[7%] w-[62%] rounded-full bg-black/45 blur-[3px]" />
        <span className="lepatus absolute top-[4%] left-[45%] aspect-square h-[62%] rounded-full" style={{ background: 'radial-gradient(closest-side, rgb(255 217 138 / .6), rgb(255 185 90 / .2) 50%, transparent)' }} />
        {/* asu on kuvassa harmaa: tiimin väri kerrotaan sen päälle, jolloin laskokset ja ääriviivat säilyvät */}
        <span className="absolute inset-0 isolate">
          <img src={kuva} alt="" draggable={false} className="h-full w-full max-w-none" />
          <span className="absolute inset-0 mix-blend-multiply" style={{ background: color, mask: maski, WebkitMask: maski }} />
        </span>
      </span>
    );
  }
  return (
    <svg viewBox="0 0 110 132" className="block h-full w-auto overflow-visible" aria-hidden strokeLinejoin="round">
      <defs>
        <radialGradient id={`${id}l`}><stop offset="0" stopColor="#ffd98a" stopOpacity=".75" /><stop offset=".45" stopColor="#ffb95a" stopOpacity=".22" /><stop offset="1" stopColor="#ffb95a" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0b1420" stopOpacity=".42" /><stop offset=".55" stopColor="#0b1420" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="50" cy="129" rx="42" ry="6" fill="#000" opacity=".45" />
      <circle cx="90" cy="84" r="62" fill={`url(#${id}l)`} className="lepatus" />
      <path d="M22 121c-8 0-12 4-12 8h28v-9zM58 120v9h28c0-6-6-9-14-9z" fill="#8c4a3d" stroke="#12222e" strokeWidth="3" />
      <path d="M28 64C18 90 12 108 11 121q8 5 14 0t14 0 14 0 14 0 13 0C79 108 76 88 68 64Z" fill={color} stroke="#12222e" strokeWidth="3" />
      <path d="M28 64C18 90 12 108 11 121q8 5 14 0t14 0 14 0 14 0 13 0C79 108 76 88 68 64Z" fill={`url(#${id}v)`} />
      <circle cx="51" cy="82" r="2.6" fill="#12222e" /><circle cx="53" cy="96" r="2.6" fill="#12222e" />
      <path d="M64 74 86 67" stroke="#12222e" strokeWidth="16" strokeLinecap="round" /><path d="M64 74 86 67" stroke={color} strokeWidth="10.5" strokeLinecap="round" />
      <circle cx="90" cy="66" r="7" fill="#f3cfa8" stroke="#12222e" strokeWidth="2.5" />
      <path d="M90 68V76" stroke="#12222e" strokeWidth="3" /><path d="M80 80 90 74 100 80V100H80Z" fill="#fff0b0" stroke="#12222e" strokeWidth="3" /><path d="M90 84c4 5 4 11 0 12-4-1-4-7 0-12z" fill="#ff9a3c" /><path d="M77 100H103" stroke="#12222e" strokeWidth="5" strokeLinecap="round" />
      <circle cx="48" cy="44" r="25" fill="#f3cfa8" stroke="#12222e" strokeWidth="3" /><path d="M25 52a25 25 0 0 0 20 17c-10-8-14-22-12-34z" fill="#c98f6a" opacity=".45" />
      <circle cx="66" cy="55" r="4.5" fill="#ee9a86" opacity=".7" />
      <path d="M22 36C20 8 50-2 66 12 82 14 96 26 98 40 88 30 80 30 73 36Z" fill={color} stroke="#12222e" strokeWidth="3" /><path d="M66 12c-8 2-12 8-12 16" stroke="#12222e" strokeWidth="2.5" fill="none" opacity=".5" />
      <path d="M21 36q26-8 53 0" stroke="#12222e" strokeWidth="13" strokeLinecap="round" fill="none" /><path d="M21 36q26-8 53 0" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="98" cy="42" r="7.5" fill="#fff" stroke="#12222e" strokeWidth="2.5" />
      <circle cx="50" cy="48" r={pelkaa ? 7.5 : 5.5} fill="#fff" stroke="#12222e" strokeWidth="2" /><circle cx="65" cy="48" r={pelkaa ? 7 : 5} fill="#fff" stroke="#12222e" strokeWidth="2" />
      <circle cx={pelkaa ? 47 : 52} cy="48" r="2.7" fill="#12222e" /><circle cx={pelkaa ? 62 : 67} cy="48" r="2.7" fill="#12222e" />
      {pelkaa ? <ellipse cx="57" cy="61" rx="5" ry="6" fill="#5b1f2a" stroke="#12222e" strokeWidth="2" /> : <path d="M51 59q6 4 12 0" stroke="#12222e" strokeWidth="3" strokeLinecap="round" fill="none" />}
    </svg>
  );
}
