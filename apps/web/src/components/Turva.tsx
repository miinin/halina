import { Component, type ReactNode } from 'react';
import { t } from '../i18n/fi.ts';
import { Button } from './ui.tsx';

/**
 * Jos yksi näkymä kaatuu, muu ruutu jää paikalleen eikä tyhjene: napit toimivat ja peli jatkuu seuraavasta vaiheesta.
 * Ilman avainta suojaa koko sivua ja tarjoaa uudelleenlatausta.
 */
export class Turva extends Component<{ /** vaihtuu vaiheen mukana: uusi vaihe yritetään näyttää taas */ avain?: string; teksti?: string; children: ReactNode }, { vika: boolean }> {
  state = { vika: false };
  static getDerivedStateFromError() {
    return { vika: true };
  }
  componentDidUpdate(ennen: { avain?: string }) {
    if (this.state.vika && ennen.avain !== this.props.avain) this.setState({ vika: false });
  }
  render() {
    if (!this.state.vika) return this.props.children;
    return (
      <div role="alert" data-testid="turva" className={`flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center ${this.props.teksti ? '' : 'min-h-dvh bg-ink'}`}>
        <p className="varjo max-w-3xl text-2xl font-extrabold text-balance @3xl:text-4xl">{this.props.teksti ?? t.turva.sivu}</p>
        {!this.props.teksti && <Button className="min-h-14 text-xl" onClick={() => location.reload()}>{t.turva.lataa}</Button>}
      </div>
    );
  }
}
