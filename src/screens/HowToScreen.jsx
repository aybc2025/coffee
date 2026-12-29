import CupArt from '../art/CupArt.jsx';
import KnobIcon from '../art/KnobIcon.jsx';
import Button from '../components/Button.jsx';
import Panel from '../components/Panel.jsx';
import Ticket from '../components/game/Ticket.jsx';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './HowToScreen.module.css';

const PICTURES = [
  <div key="1" className={css.ticket}><Ticket items="cocoa,cocoa" /></div>,
  <CupArt key="2" items="cocoa,cocoa" phase="filled" selected />,
  <span key="3" className={css.pour}><KnobIcon phase="filled" /></span>,
  <span key="4" className={css.go}><KnobIcon phase="ready" /></span>,
  <span key="5" className={css.stop}><KnobIcon phase="overflowed" /></span>,
  <svg key="6" className={css.arrow} viewBox="0 0 20 24"><path d="M3 2l15 10L3 22z" fill="currentColor" /></svg>,
];

export default function HowToScreen({ onDone }) {
  const { t } = useSettings();
  return (
    <main className={css.screen}>
      <Panel>
        <h1>{t.howTo}</h1>
        <ol className={css.steps}>
          {t.steps.map((text, i) => <li key={text}><div className={css.picture}>{PICTURES[i]}</div><p>{text}</p></li>)}
        </ol>
        <Button onClick={onDone}>{t.gotIt}</Button>
      </Panel>
    </main>
  );
}
