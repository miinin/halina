import { t } from '../i18n/fi.ts';
import { Icon } from '../components/icons.tsx';
import { setMuted, useAanetEstetty, useMykistetty } from '../lib/sound.ts';

/** Aulan yläreunassa: äänet puuttuvat, ja miten ne saa päälle. */
export function AaniIlmoitus() {
  const mykistetty = useMykistetty();
  const estetty = useAanetEstetty();
  if (!mykistetty && !estetty) return null;
  // estetyt äänet avaa mikä tahansa napautus, joten nappi ei tarvitse omaa toimintoa
  return (
    <button type="button" onClick={mykistetty ? () => setMuted(false) : undefined} className="relative z-10 flex w-full items-center justify-center gap-3 bg-accent2 px-6 py-3 text-center text-xl font-extrabold text-ink [&_svg]:h-7 [&_svg]:w-7">
      <Icon.mute />
      <span>{mykistetty ? t.host.aanetMykistetty : t.host.aanetEstetty}</span>
      {mykistetty && <span className="rounded-lg bg-ink px-3 py-1 text-base text-white">{t.host.unmute}</span>}
    </button>
  );
}
