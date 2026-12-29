/** Mansikkaniemen maiseman päälle tulevat kerrokset: hämärä, tähdet ja kuu. Mikään niistä ei liiku, joten ne eivät kuormita konetta pelin aikana. */

/** Avoin taivas kuvassa mansikkaniemi (1280 × 720): puiden päällä ei ole tähtiä. */
const TAHDET = [[492, 34], [530, 92], [566, 20], [598, 128], [548, 168], [636, 58], [676, 22], [668, 206], [612, 236], [742, 38], [784, 138], [806, 66], [838, 186], [872, 24], [896, 112], [934, 58], [962, 204], [560, 262], [748, 252], [884, 256]] as const;

/** Yön värit svg-maiseman päälle. `maara` 0–1: puolivälissä näkyvät ensimmäiset tähdet. */
export function Hamara({ maara, id }: { maara: number; id: string }) {
  if (maara <= 0) return null;
  const tahtia = Math.round(TAHDET.length * Math.max(0, (maara - 0.3) / 0.7));
  return (
    <>
      <defs>
        <linearGradient id={`${id}-taivas`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d2036" /><stop offset=".6" stopColor="#2c4c66" /><stop offset="1" stopColor="#0f2233" /></linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#${id}-taivas)`} style={{ mixBlendMode: 'multiply' }} opacity={0.92 * maara} />
      <rect width="1280" height="720" fill="#0d2540" opacity={0.28 * maara} />
      <g fill="#fff6df">{TAHDET.slice(0, tahtia).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.2 + (i % 3) * 0.7} opacity={0.9 - (i % 4) * 0.12} />)}</g>
    </>
  );
}

/** Kuu ja sen silta järvellä. */
export const Kuu = ({ x, y, maara = 1 }: { x: number; y: number; maara?: number }) => (
  <g opacity={maara}>
    <defs><radialGradient id="kuun-hehku"><stop offset="0" stopColor="#fff3cf" stopOpacity=".5" /><stop offset=".4" stopColor="#fff3cf" stopOpacity=".14" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient></defs>
    <g transform={`translate(${x} ${y})`}>
      <circle r="190" fill="url(#kuun-hehku)" />
      <circle r="38" fill="#fff3cf" />
      <g fill="#e6d3a2" opacity=".7"><circle cx="-12" cy="-10" r="7" /><circle cx="12" cy="10" r="10" /><circle cx="6" cy="-22" r="4.500" /></g>
    </g>
    <g fill="#fff3cf">{[34, 58, 46, 80, 62, 96, 70].map((w, i) => <rect key={i} x={x - w / 2 + (i % 2 ? 9 : -7)} y={530 + i * 13} width={w} height="2.500" rx="1.250" opacity={0.42 - i * 0.045} />)}</g>
  </g>
);
