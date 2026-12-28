import type { ReactNode } from 'react';
import type { LeiriModeId } from '@halina/engine';

/**
 * Pelien näyttämöt: jokaisella pelillä on oma paikkansa. Lavasteet ovat reunoilla ja alhaalla, koska peli
 * näytetään ruudun keskellä. `sisa` = sisätila, joka peittää taivaan ja metsän kokonaan.
 */
export interface Lavaste {
  sisa?: boolean;
  piirra: (x: { tumma: string; valo: string; paiva?: boolean }) => ReactNode;
}

const W = 1280;
const toista = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
/** Sama kuvio peilattuna ruudun toiseen reunaan. */
const Molemmin = ({ children }: { children: ReactNode }) => <><g>{children}</g><g transform={`translate(${W} 0) scale(-1 1)`}>{children}</g></>;

/** Lautaseinä: raidat ja oksankohdat. */
const Laudat = ({ vari, rako, vali = 92 }: { vari: string; rako: string; vali?: number }) => (
  <>
    <rect width={W} height="720" fill={vari} />
    <g stroke={rako} strokeWidth="4">{toista(Math.floor(720 / vali) + 1, (i) => <path key={i} d={`M0 ${i * vali + 14}H${W}`} />)}</g>
    <g fill={rako} opacity=".5">{toista(18, (i) => <ellipse key={i} cx={(i * 397) % W} cy={((i * 5) % 8) * vali + 58} rx="11" ry="6" />)}</g>
  </>
);

/** Esirippu reunoilla ja kappa ylhäällä. */
const Esirippu = ({ a, b, kulta = '#ffcf6b' }: { a: string; b: string; kulta?: string }) => (
  <>
    <Molemmin>
      <path d="M-10-10H190C176 180 150 330 70 430 96 540 110 640 104 740H-10Z" fill={a} />
      <g fill={b} opacity=".75">
        <path d="M26-10H58C54 190 44 330 30 426 44 540 50 640 46 740H20C26 640 20 530 8 426 22 320 28 180 26-10Z" />
        <path d="M96-10H122C116 180 98 320 56 426 78 530 88 640 84 740H68C72 640 60 530 44 426 80 320 96 180 96-10Z" />
      </g>
      <path d="M-10 412C30 440 60 440 84 418L78 446C52 462 20 460-10 440Z" fill={kulta} />
    </Molemmin>
    <path d={`M-10-10H1290V46${toista(8, (i) => `Q${1210 - i * 160} 118 ${1130 - i * 160} 46`).join('')}V-10Z`} fill={a} />
    <path d={`M1290 46${toista(8, (i) => `Q${1210 - i * 160} 118 ${1130 - i * 160} 46`).join('')}`} fill="none" stroke={kulta} strokeWidth="7" />
  </>
);

const Lattia = ({ vari, rako, y = 600 }: { vari: string; rako: string; y?: number }) => (
  <>
    <rect y={y} width={W} height={720 - y} fill={vari} />
    <g stroke={rako} strokeWidth="3" opacity=".7">{toista(15, (i) => <path key={i} d={`M${640 + (i - 7) * 74} ${y}L${640 + (i - 7) * 190} 720`} />)}</g>
    <rect y={y} width={W} height="7" fill="#fff" opacity=".12" />
  </>
);

/** Valokeila katosta lavalle. */
const Keila = ({ x, leveys = 330, vari = '#fff3c9' }: { x: number; leveys?: number; vari?: string }) => (
  <path d={`M${x - 22} -10H${x + 22}L${x + leveys} 640H${x - leveys}Z`} fill={vari} opacity=".12" />
);

const Kirjahylly = ({ x, leveys = 200, runko = '#3b2416' }: { x: number; leveys?: number; runko?: string }) => {
  const varit = ['#a8472f', '#2f6f73', '#c08a35', '#5d4a7a', '#7d9155', '#8c3a4d', '#305b80'];
  return (
    <g transform={`translate(${x} 0)`}>
      <rect y="-10" width={leveys} height="740" fill={runko} />
      {toista(5, (r) => (
        <g key={r} transform={`translate(12 ${r * 146 - 22})`}>
          <rect width={leveys - 24} height="130" fill="#1a0f0a" />
          {toista(Math.floor((leveys - 30) / 21), (i) => {
            const h = 82 + ((i * 37 + r * 53) % 40);
            const kallo = (i * 7 + r * 3) % 9 === 0 ? 9 : 0;
            return <rect key={i} x={4 + i * 21} y={130 - h} width="17" height={h} rx="2" fill={varit[(i * 3 + r * 5) % 7]} transform={`rotate(${kallo} ${4 + i * 21} 130)`} />;
          })}
        </g>
      ))}
    </g>
  );
};

/** Saunan lauteet, ikkuna ja kiuas. */
const Sauna = ({ seina, rako, laude, hehku, ikkuna }: { seina: string; rako: string; laude: string; hehku: string; ikkuna: string }) => (
  <>
    <Laudat vari={seina} rako={rako} />
    <rect x="86" y="96" width="150" height="126" rx="8" fill={ikkuna} stroke={laude} strokeWidth="14" />
    <path d="M161 96V222M86 159H236" stroke={laude} strokeWidth="8" />
    <path d="M0 470H330V510H0ZM0 590H430V632H0Z" fill={laude} />
    <path d="M0 510H300V590H0ZM0 632H400V720H0Z" fill="#000" opacity=".35" />
    <g stroke="#000" strokeOpacity=".28" strokeWidth="4"><path d="M0 484H330M0 498H330M0 606H430M0 620H430" /></g>
    {/* löylykiulu */}
    <path d="M196 402H276L266 468H206Z" fill="#b9793f" /><path d="M199 420H273M203 448H269" stroke="#5a3417" strokeWidth="6" /><path d="M204 402C204 356 268 356 268 402" fill="none" stroke="#5a3417" strokeWidth="7" />
    {/* kiuas */}
    <circle cx="1130" cy="560" r="260" fill={hehku} opacity=".28" />
    <rect x="1022" y="508" width="216" height="222" rx="14" fill="#1d1a1b" />
    <rect x="1066" y="586" width="128" height="86" rx="8" fill={hehku} /><path d="M1082 672C1070 634 1104 630 1100 596 1132 616 1128 640 1144 622 1158 640 1172 648 1168 672Z" fill="#ffe08a" />
    <g fill="#5b5656" stroke="#2c2829" strokeWidth="4">{[[1040, 500], [1082, 490], [1126, 498], [1170, 488], [1214, 500], [1060, 468], [1106, 460], [1152, 462], [1194, 470]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="27" ry="20" />)}</g>
    <rect x="1112" y="-10" width="36" height="450" fill="#1d1a1b" />
    <g className="pilvet" fill="#fff" opacity=".1"><ellipse cx="1090" cy="380" rx="150" ry="34" /><ellipse cx="960" cy="300" rx="190" ry="38" /><ellipse cx="1120" cy="220" rx="170" ry="30" /></g>
  </>
);

const Talo = ({ x, y, k = 1, seina, katto, ikkuna }: { x: number; y: number; k?: number; seina: string; katto: string; ikkuna: string }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x="12" y="-92" width="136" height="100" fill={seina} />
    <path d="M-6-86 80-160 166-86Z" fill={katto} />
    <rect x="112" y="-158" width="20" height="44" fill={katto} />
    <g fill={ikkuna}><rect x="30" y="-66" width="34" height="34" rx="3" /><rect x="98" y="-66" width="34" height="34" rx="3" /></g>
    <path d="M47-66V-32M30-49H64M115-66V-32M98-49H132" stroke={seina} strokeWidth="4" />
    <rect x="68" y="-48" width="26" height="56" rx="3" fill={katto} />
  </g>
);

const Lehti = ({ d, vari, suoni }: { d: string; vari: string; suoni: string }) => (
  <g transform={d}>
    <path d="M0 0C-120-70-150-230-20-390 118-250 126-90 0 0Z" fill={vari} />
    <path d="M0 0C-14-130-20-260-20-380M-8-90-74-150M-6-90 58-150M-14-170-84-236M-12-170 62-238M-17-250-66-300M-16-250 38-300" fill="none" stroke={suoni} strokeWidth="7" strokeLinecap="round" />
  </g>
);

const Lyhty = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><circle r="92" fill="#ffd98a" opacity=".16" /><path d="M0-60V-34" stroke="#2a1a10" strokeWidth="4" /><path d="M-18-34H18L24 24H-24Z" fill="#ffd98a" /><path d="M-22-38H22M-28 26H28" stroke="#2a1a10" strokeWidth="8" strokeLinecap="round" /></g>
);

export const NAYTTAMOT: Partial<Record<LeiriModeId, Lavaste>> = {
  // eväsretki metsän reunassa: ruutuliina ja harakan pesä oksalla
  harakka: {
    piirra: ({ tumma }) => (
      <>
        <path d="M-10 560C200 530 1080 530 1290 560V730H-10Z" fill="#b8443c" />
        <g fill="#fff4e0" opacity=".85">{toista(12, (i) => toista(3, (r) => ((i + r) % 2 ? null : <rect key={`${i}-${r}`} x={i * 110 - 14} y={566 + r * 54} width="110" height="54" />)))}</g>
        <path d="M-10 552C200 522 1080 522 1290 552" fill="none" stroke="#fff4e0" strokeWidth="8" />
        <path d="M1290 96C1180 116 1100 150 990 140M1150 126C1120 176 1080 190 1050 214" fill="none" stroke={tumma} strokeWidth="17" strokeLinecap="round" />
        <path d="M1108 150C1112 196 1240 196 1246 146Z" fill="#6b4a2c" /><path d="M1100 156 1254 148M1106 168 1246 160M1118 182 1236 172" stroke="#3c2715" strokeWidth="6" strokeLinecap="round" />
        <g fill="#cfe6e2"><ellipse cx="1150" cy="144" rx="17" ry="20" /><ellipse cx="1184" cy="140" rx="17" ry="20" /><ellipse cx="1214" cy="144" rx="15" ry="18" /></g>
      </>
    ),
  },
  // koululuokka: liitutaulu, karttapallo ja kirjapino
  tasovisa: {
    sisa: true,
    piirra: () => (
      <>
        <rect width={W} height="720" fill="#2f6a63" />
        <rect x="40" y="64" width="1200" height="470" rx="10" fill="#1c4a41" stroke="#8a5a35" strokeWidth="20" />
        <g stroke="#dff3ea" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".28">
          <path d="M86 130h70M121 96v70M1130 112l60 60M1190 112l-60 60" /><circle cx="118" cy="250" r="36" /><path d="M1110 270h84M1110 296h84M74 420l44-76 44 76zM1110 420q22-60 44 0t44 0" />
        </g>
        <path d="M0 600H1280V720H0Z" fill="#8a5a35" /><path d="M0 600H1280V622H0Z" fill="#b57a49" />
        <g transform="translate(76 600)"><path d="M0 0h84M42 0v-26" stroke="#3b2416" strokeWidth="11" strokeLinecap="round" /><circle cx="42" cy="-72" r="50" fill="#4a90b8" /><path d="M10-100c20-22 40-6 34 10s-30 6-26 26-24 6-24-6zM54-60c22-10 34 8 20 26s-26 0-20-26z" fill="#86b36b" /><path d="M8-118A58 58 0 0 1 84-32" fill="none" stroke="#3b2416" strokeWidth="6" /></g>
        <g transform="translate(1090 600)"><rect y="-30" width="130" height="30" rx="4" fill="#a8472f" /><rect x="12" y="-58" width="112" height="28" rx="4" fill="#c08a35" /><rect x="4" y="-84" width="104" height="26" rx="4" fill="#305b80" /><circle cx="56" cy="-106" r="23" fill="#d8473a" /><path d="M56-126q4-14 16-16" stroke="#3b2416" strokeWidth="5" fill="none" /></g>
      </>
    ),
  },
  // markkinat: viirinauhat, kojut ja maalitaulut
  lahin: {
    piirra: ({ tumma }) => (
      <>
        {[[34, 60], [92, 40]].map(([y, s], k) => (
          <g key={k}>
            <path d={`M-10 ${y}Q640 ${y + 110} 1290 ${y}`} fill="none" stroke={tumma} strokeWidth="4" />
            {toista(17, (i) => {
              const x = i * 80 - 10;
              const yy = y + 110 * 2 * ((x + 10) / 1300) * (1 - (x + 10) / 1300);
              return <path key={i} d={`M${x - 17} ${yy}h34l-17 ${s}z`} fill={['#e8604c', '#ffc23d', '#58cbe0', '#fff1dc'][(i + k) % 4]} />;
            })}
          </g>
        ))}
        <Molemmin>
          <path d="M-10 440H190V730H-10Z" fill="#7a4a2c" /><path d="M-10 516H200V540H-10Z" fill="#b57a49" />
          {toista(5, (i) => <path key={i} d={`M${i * 44 - 14} 372h44v66q-22 26-44 0z`} fill={i % 2 ? '#fff1dc' : '#e8604c'} />)}
          <circle cx="86" cy="620" r="52" fill="#fff1dc" /><circle cx="86" cy="620" r="36" fill="#e8604c" /><circle cx="86" cy="620" r="19" fill="#fff1dc" /><circle cx="86" cy="620" r="8" fill="#e8604c" />
        </Molemmin>
      </>
    ),
  },
  // stand up -lava: tiiliseinä, valokeila ja mikrofoni
  sutkaus: {
    sisa: true,
    piirra: () => (
      <>
        <rect width={W} height="720" fill="#6d3529" />
        <g fill="#8a4635">{toista(16, (r) => toista(12, (i) => <rect key={`${r}-${i}`} x={i * 118 - (r % 2 ? 60 : 0)} y={r * 40} width="110" height="33" rx="3" opacity={0.55 + ((i * 7 + r * 5) % 5) * 0.11} />))}</g>
        <Keila x={640} leveys={430} />
        <Keila x={200} leveys={150} vari="#8fd3ff" /><Keila x={1080} leveys={150} vari="#ff9fb4" />
        <Lattia vari="#4a2a1c" rako="#2a160d" y={626} />
        <g transform="translate(132 640)"><ellipse rx="54" ry="13" fill="#181216" /><path d="M0 0V-226" stroke="#c8ccd2" strokeWidth="9" /><path d="M0-224 26-258" stroke="#c8ccd2" strokeWidth="8" /><rect x="14" y="-318" width="42" height="66" rx="21" fill="#2b2f36" transform="rotate(38 35 -285)" /><path d="M14-300 54-268" stroke="#8d949e" strokeWidth="7" /></g>
        <g transform="translate(1130 640)"><path d="M-44-126H44M-30-120-44 6M30-120 44 6M-36-56H36" stroke="#c99a5b" strokeWidth="13" strokeLinecap="round" /><path d="M-14-132h28l-5-46h-18z" fill="#bfe3ef" /></g>
      </>
    ),
  },
  // hyönteisen silmin: jättimäiset lehdet ja kastepisarat
  suurennus: {
    piirra: () => (
      <>
        <Lehti d="translate(-20 760) rotate(28) scale(1.35)" vari="#1f6e4a" suoni="#3f9a68" />
        <Lehti d="translate(120 790) rotate(58) scale(1.1)" vari="#2f8a58" suoni="#59b67c" />
        <Lehti d="translate(1300 760) rotate(-26) scale(1.4)" vari="#1f6e4a" suoni="#3f9a68" />
        <Lehti d="translate(1150 800) rotate(-60) scale(1.05)" vari="#2f8a58" suoni="#59b67c" />
        <Lehti d="translate(1310 -40) rotate(-138) scale(.8)" vari="#17583b" suoni="#33835a" />
        <Lehti d="translate(-20 -50) rotate(140) scale(.75)" vari="#17583b" suoni="#33835a" />
        <g><circle cx="150" cy="420" r="25" fill="#cdf3ee" opacity=".7" /><circle cx="142" cy="412" r="8" fill="#fff" /><circle cx="1112" cy="470" r="20" fill="#cdf3ee" opacity=".7" /><circle cx="1105" cy="463" r="6" fill="#fff" /></g>
      </>
    ),
  },
  // sateinen kuja: katulamput ja varjoisat seinät
  huijari: {
    piirra: () => (
      <>
        <Molemmin>
          <path d="M-10-10H150L96 730H-10Z" fill="#151b2b" />
          <g fill="#ffd98a" opacity=".75"><rect x="26" y="120" width="42" height="62" /><rect x="22" y="420" width="38" height="62" /></g>
          <path d="M47 120V182M26 150H68M41 420V482M22 450H60" stroke="#151b2b" strokeWidth="5" />
        </Molemmin>
        <path d="M0 640H1280V720H0Z" fill="#10141f" /><ellipse cx="300" cy="676" rx="190" ry="17" fill="#ffd98a" opacity=".2" /><ellipse cx="980" cy="676" rx="190" ry="17" fill="#ffd98a" opacity=".2" />
        {[210, 1070].map((x) => (
          <g key={x} transform={`translate(${x} 660)`}><path d="M-120 0 0-440 120 0Z" fill="#ffd98a" opacity=".1" /><path d="M0 0V-440" stroke="#0a0d15" strokeWidth="13" /><path d="M-22-440H22L30-496H-30Z" fill="#ffe3a1" /><path d="M-36-498 0-530 36-498Z" fill="#0a0d15" /><rect x="-20" y="-14" width="40" height="20" rx="4" fill="#0a0d15" /></g>
        ))}
      </>
    ),
  },
  // laivan kansi: kaide, köydet ja ruori
  kartta: {
    piirra: () => (
      <>
        <path d="M-10 510C120 492 240 528 360 510S600 492 720 510 960 528 1080 510 1230 496 1290 510V730H-10Z" fill="#1c5f80" />
        <path d="M-10 640H1290V730H-10Z" fill="#6e4426" /><path d="M-10 668H1290M-10 696H1290" stroke="#4a2c17" strokeWidth="5" />
        <path d="M-10 556H1290" stroke="#a86a37" strokeWidth="20" /><g fill="#8a5428">{toista(17, (i) => <path key={i} d={`M${i * 82 - 24} 564h20q8 40-4 76h-12q-12-36-4-76z`} />)}</g>
        <path d="M66 730V-10M0 60 66 150M-10 300 66 420M1214 730V-10M1290 60 1214 150M1290 300 1214 420" stroke="#4a2c17" strokeWidth="13" />
        <path d="M66 90 196 640M66 90 250 640M1214 90 1084 640M1214 90 1030 640" stroke="#d9b98a" strokeWidth="4" opacity=".7" />
        <g transform="translate(1128 566)"><g stroke="#8a5428" strokeWidth="11" strokeLinecap="round">{toista(8, (i) => <path key={i} d="M0 0V-88" transform={`rotate(${i * 45})`} />)}</g><circle r="60" fill="none" stroke="#c07f42" strokeWidth="15" /><circle r="17" fill="#ffcf6b" /></g>
      </>
    ),
  },
  // vanhan mökin käytävä: tapetti, muotokuvat ja kuutamoikkunat
  kummitus: {
    sisa: true,
    piirra: () => (
      <>
        <rect width={W} height="720" fill="#1b2f3d" />
        <g fill="#22394a">{toista(14, (i) => <rect key={i} x={i * 96} width="48" height="720" />)}</g>
        {[96, 1056].map((x) => (
          <g key={x}><path d={`M${x} 330V150a64 64 0 0 1 128 0V330Z`} fill="#9ec4d8" /><circle cx={x + 84} cy="150" r="24" fill="#f4f8e6" /><path d={`M${x + 64} 86V330M${x} 206H${x + 128}`} stroke="#4a3020" strokeWidth="9" /><path d={`M${x} 330V150a64 64 0 0 1 128 0V330Z`} fill="none" stroke="#4a3020" strokeWidth="15" /><path d={`M${x} 336H${x + 128}L${x + 210} 640H${x - 30}Z`} fill="#9ec4d8" opacity=".1" /></g>
        ))}
        {[330, 860].map((x, i) => (
          <g key={x} transform={`rotate(${i ? 3 : -3} ${x + 45} 120)`}><rect x={x} y="100" width="92" height="118" fill="#111c25" stroke="#8a6a35" strokeWidth="11" /><circle cx={x + 46} cy="146" r="19" fill="#5f7886" /><path d={`M${x + 16} 208q30-52 60 0z`} fill="#5f7886" /><g fill="#ffe58a"><circle cx={x + 39} cy="144" r="3.5" /><circle cx={x + 53} cy="144" r="3.5" /></g></g>
        ))}
        <path d="M0 0H150Q60 30 40 74T0 140ZM1280 0H1130Q1220 30 1240 74T1280 140Z" fill="none" stroke="#dce8ee" strokeWidth="2" opacity=".5" /><path d="M0 0 96 26M0 0 40 74M0 0 14 110M1280 0 1184 26M1280 0 1240 74M1280 0 1266 110" stroke="#dce8ee" strokeWidth="2" opacity=".5" />
        <rect y="560" width={W} height="160" fill="#3a2228" /><path d="M0 548H1280V566H0Z" fill="#5a3a30" />
      </>
    ),
  },
  // iltamien lava
  eniten: { sisa: true, piirra: () => (<><rect width={W} height="720" fill="#5a2a3c" /><circle cx="640" cy="330" r="430" fill="#ffd193" opacity=".18" /><Keila x={420} /><Keila x={860} /><Lattia vari="#7a4a2c" rako="#4a2c17" /><Esirippu a="#a32f3b" b="#6d1a28" /></>) },
  mittari: { sisa: true, piirra: () => <Sauna seina="#8a5630" rako="#5f3719" laude="#c98f56" hehku="#ff7a2f" ikkuna="#ffcf8a" /> },
  // sirkusteltta
  potypuhe: {
    sisa: true,
    piirra: () => (
      <>
        {toista(16, (i) => <path key={i} d={`M640-90L${i * 170 - 640} 620H${i * 170 - 470}Z`} fill={i % 2 ? '#e9c98f' : '#a83a34'} />)}
        <path d="M0 610H1280V720H0Z" fill="#c99a5b" /><ellipse cx="640" cy="650" rx="560" ry="60" fill="#e0b878" />
        <path d={`M0 590${toista(16, (i) => `q40 46 80 0`).join('')}V560H0Z`} fill="#ffcf6b" />
        <g transform="translate(140 640)"><path d="M-56 0H56L40-62H-40Z" fill="#305b80" /><path d="M-48-30H48" stroke="#ffcf6b" strokeWidth="9" /><circle cy="-98" r="37" fill="#e8604c" /><path d="M0-134a37 37 0 0 1 0 73a60 60 0 0 0 0-73" fill="#fff1dc" /></g>
        <g transform="translate(1140 640)" fill="none" stroke="#ffcf6b" strokeWidth="11"><circle cy="-78" r="64" /><path d="M-40-20-56 0M40-20 56 0" /></g>
      </>
    ),
  },
  // olohuone, jonka seinällä on koko porukan valokuvat
  porukka: {
    sisa: true,
    piirra: () => (
      <>
        <Laudat vari="#5b4038" rako="#432e28" />
        <Molemmin>
          {([[34, 84, 128, 100, '#d9b77e'], [186, 58, 88, 112, '#c98f7a'], [52, 222, 96, 124, '#8fa9a4'], [174, 208, 116, 90, '#b8a3c0'], [36, 388, 132, 96, '#c9a98a']] as const).map(([x, y, w, h, v], i) => (
            <g key={i} transform={`rotate(${[-3, 2, 1, -2, 2][i]} ${x + w / 2} ${y})`}>
              <rect x={x} y={y} width={w} height={h} rx="4" fill="#2c1d18" /><rect x={x + 9} y={y + 9} width={w - 18} height={h - 18} fill={v} opacity=".75" />
              <g fill="#3a2822" opacity=".7">{toista(1 + (i % 3), (k) => { const cx = x + w / 2 + (k - (i % 3) / 2) * 30; return <g key={k}><circle cx={cx} cy={y + h * 0.48} r="11" /><path d={`M${cx - 18} ${y + h - 9}a18 22 0 0 1 36 0z`} /></g>; })}</g>
            </g>
          ))}
        </Molemmin>
        <Lattia vari="#3f2a22" rako="#2c1c16" y={622} />
        <ellipse cx="640" cy="684" rx="470" ry="44" fill="#7a4a44" opacity=".7" />
      </>
    ),
  },
  // puhelinlinja kylien välillä
  puhelin: {
    piirra: () => (
      <>
        {[120, 1160].map((x) => <g key={x} transform={`translate(${x} 700)`}><path d="M0 20V-560" stroke="#3a2415" strokeWidth="19" /><path d="M-76-520H76M-58-460H58" stroke="#3a2415" strokeWidth="13" strokeLinecap="round" /><g fill="#dff1f0">{[[-66, -544], [-26, -544], [26, -544], [66, -544], [-48, -482], [48, -482]].map(([a, b]) => <rect key={`${a}${b}`} x={a - 7} y={b} width="14" height="21" rx="6" />)}</g></g>)}
        <g fill="none" stroke="#1b1512" strokeWidth="3.5"><path d="M54 156Q640 270 1094 156M94 156Q640 252 1134 156M146 156Q640 262 1186 156M186 156Q640 244 1226 156M-10 176 54 156M1226 156 1290 176" /></g>
        <g fill="#1b1512">{[[470, 214], [512, 219], [780, 215]].map(([x, y]) => <path key={x} d={`M${x} ${y}q-15-6-13-22t18-13q9 1 11 8l12 3-11 5q-1 13-10 19l-14 14z`} />)}</g>
      </>
    ),
  },
  // korttipöytä lampun alla
  peitesanat: {
    sisa: true,
    piirra: () => (
      <>
        <rect width={W} height="720" fill="#2a1c22" />
        <path d="M560-10H720L980 330H300Z" fill="#ffe3a1" opacity=".14" />
        <path d="M640-10V20" stroke="#0f0a0c" strokeWidth="8" /><path d="M560 62Q640-30 720 62Z" fill="#2f7a5a" /><ellipse cx="640" cy="62" rx="80" ry="10" fill="#ffe9b0" />
        <path d="M-60 740C-20 330 180 250 640 250S1300 330 1340 740Z" fill="#5a3620" /><path d="M-10 740C30 366 210 284 640 284S1250 366 1290 740Z" fill="#1f6b4d" /><path d="M60 740C100 410 250 326 640 326S1180 410 1220 740" fill="none" stroke="#3b8f6b" strokeWidth="4" />
        <g><rect x="60" y="170" width="70" height="98" rx="8" fill="#fff6e6" transform="rotate(-18 95 219)" /><rect x="104" y="164" width="70" height="98" rx="8" fill="#e8604c" transform="rotate(4 139 213)" /><rect x="1130" y="168" width="70" height="98" rx="8" fill="#305b80" transform="rotate(14 1165 217)" /></g>
      </>
    ),
  },
  // lyhdyt puiden välissä
  samavihje: { piirra: ({ tumma }) => (<><path d="M-10 60Q330 190 640 96T1290 70" fill="none" stroke={tumma} strokeWidth="5" />{[[80, 156], [270, 196], [1010, 156], [1200, 146]].map(([x, y]) => <Lyhty key={x} x={x} y={y} />)}</>) },
  // kylä yöllä ja päivällä
  ihmissusi: {
    piirra: ({ paiva }) => {
      const x = paiva ? { seina: '#c9583f', katto: '#5a3a30', ikkuna: '#d8eef5' } : { seina: '#1d2c38', katto: '#0d161d', ikkuna: '#ffc75f' };
      return (
        <>
          <path d="M-10 640C260 600 1020 600 1290 640V730H-10Z" fill={paiva ? '#5f8a4c' : '#0b151b'} />
          <Talo x={-20} y={668} k={1.5} {...x} /><Talo x={240} y={632} k={0.8} {...x} seina={paiva ? '#e0b45c' : x.seina} /><Talo x={900} y={632} k={0.8} {...x} seina={paiva ? '#7fa3b8' : x.seina} /><Talo x={1050} y={668} k={1.5} {...x} seina={paiva ? '#d99a4e' : x.seina} />
          <path d="M560 730Q600 650 640 622Q690 650 740 730Z" fill={paiva ? '#d9c39a' : '#1c2a33'} />
        </>
      );
    },
  },
  // savusauna: tummat hirret ja hehkuva kiuas
  pommi: { sisa: true, piirra: () => <Sauna seina="#3a231c" rako="#1f110d" laude="#6b4229" hehku="#ff5a2a" ikkuna="#c9533a" /> },
  // uimaranta ja matkaradio
  aalto: {
    piirra: () => (
      <>
        <path d="M-10 640C240 610 420 660 700 636S1120 616 1290 640V730H-10Z" fill="#e8c78f" />
        <g transform="translate(150 660) rotate(-14)"><path d="M0 20V-260" stroke="#7a4a2c" strokeWidth="10" />{toista(6, (i) => <path key={i} d={`M0-272Q${-150 + i * 50}-250 ${-150 + i * 50}-170Q${-125 + i * 50}-196 ${-100 + i * 50}-170Q${-100 + i * 50}-250 0-272Z`} fill={i % 2 ? '#fff6e6' : '#e8604c'} />)}</g>
        <g transform="translate(1040 668)"><path d="M110-104 156-190" stroke="#2a1a10" strokeWidth="6" /><rect y="-104" width="170" height="104" rx="14" fill="#2f7a86" /><circle cx="48" cy="-52" r="34" fill="#12303a" /><circle cx="48" cy="-52" r="17" fill="#3f93a0" /><rect x="96" y="-84" width="58" height="26" rx="5" fill="#ffe3a1" /><circle cx="108" cy="-32" r="9" fill="#fff1dc" /><circle cx="140" cy="-32" r="9" fill="#fff1dc" /></g>
      </>
    ),
  },
  // teatteri
  kolme: { sisa: true, piirra: () => (<><rect width={W} height="720" fill="#26393a" /><path d="M200 600V330L360 220 520 330V600ZM800 600V300L940 190 1080 300V600Z" fill="#335052" /><path d="M560 600C590 480 690 480 720 600Z" fill="#3d6062" /><Keila x={640} leveys={400} /><Lattia vari="#8a5a35" rako="#563419" /><Esirippu a="#2f7a5a" b="#1b5140" /><g fill="#ffe3a1">{toista(9, (i) => <path key={i} d={`M${176 + i * 116} 720a28 28 0 0 1 56 0z`} />)}</g></>) },
  // hämärä kirjasto
  saanto: { sisa: true, piirra: () => (<><rect width={W} height="720" fill="#24403f" /><path d="M520 470V230a120 120 0 0 1 240 0V470Z" fill="#ffc98f" opacity=".5" /><path d="M640 110V470M520 290H760" stroke="#1b2b2c" strokeWidth="10" /><Lattia vari="#5a3620" rako="#38200f" y={630} /><Kirjahylly x={0} leveys={236} /><Kirjahylly x={1044} leveys={236} /><circle cx="300" cy="560" r="120" fill="#ffd98a" opacity=".2" /><path d="M262 540h76l-16-56h-44zM300 540v86M272 630h56" fill="#ffd98a" stroke="#1b1512" strokeWidth="6" /></>) },
};
