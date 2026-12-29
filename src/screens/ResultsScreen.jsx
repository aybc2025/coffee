import Button from '../components/Button.jsx';
import Stars from '../components/Stars.jsx';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './ResultsScreen.module.css';

export default function ResultsScreen({ result, shift, onAgain, onNext, onLeave }) {
  const { t } = useSettings();
  const { score, stars, isBest, stats } = result;
  const words = t.results;
  const target = shift.stars[stars];
  return (
    <main className={css.screen}>
      <h1>{t.shift(shift.id)}</h1>
      <Stars count={stars} large />
      <p className={css.score}>{score.toLocaleString('en')}</p>
      <p>{isBest && `${words.best}. `}{target ? words.next((target - score).toLocaleString('en')) : words.all}</p>
      <dl>
        {['served', 'perfect', 'lost', 'bestRun'].map((key) => (
          <div key={key}><dt>{words[key]}</dt><dd>{stats[key]}</dd></div>
        ))}
      </dl>
      <div className={css.actions}>
        {onNext && <Button onClick={onNext}>{words.nextShift}</Button>}
        <Button quiet={Boolean(onNext)} onClick={onAgain}>{words.again}</Button>
        <Button quiet onClick={onLeave}>{t.leave}</Button>
      </div>
    </main>
  );
}
