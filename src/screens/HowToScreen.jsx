import CupArt from '../art/CupArt.jsx';
import DrinkIcon from '../art/DrinkIcon.jsx';
import KnobIcon from '../art/KnobIcon.jsx';
import Button from '../components/Button.jsx';
import Ticket from '../components/game/Ticket.jsx';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './HowToScreen.module.css';

const PICTURES = [
  <Ticket key="1" items="milk" patience={0.6} />,
  <DrinkIcon key="2" drink="cinnamon" />,
  <CupArt key="3" items="espresso" fill={0.5} pouring />,
  <span key="4" className={css.ready}><KnobIcon phase="ready" /></span>,
  <CupArt key="5" items="milk" fill={1.2} pouring />,
  <CupArt key="6" items="cinnamon,milk" fill={0} selected />,
];

export default function HowToScreen({ onDone }) {
  const { t } = useSettings();
  return (
    <main className={css.screen}>
      <h1>{t.howTo}</h1>
      <ol>
        {t.steps.map((text, i) => <li key={text}><div className={css.picture}>{PICTURES[i]}</div><p>{text}</p></li>)}
      </ol>
      <Button onClick={onDone}>{t.gotIt}</Button>
    </main>
  );
}
