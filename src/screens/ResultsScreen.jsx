import Button from '../components/Button.jsx';
import Panel from '../components/Panel.jsx';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './ResultsScreen.module.css';

export default function ResultsScreen({ result, level, onAgain, onNext, onLeave }) {
  const { t } = useSettings();
  const { score, bonus, passed, isBest, stats } = result;
  const words = t.results;
  const rows = [
    [words.served, t.of(stats.served, level.orders)], [words.best1000, stats.best], [words.lost, stats.lost], [words.bonus, bonus.toLocaleString('en')],
  ];
  return (
    <main className={css.screen}>
      <Panel>
        <h1>{passed ? words.passed : words.closed}</h1>
        <p className={css.score}>{score.toLocaleString('en')}</p>
        <p>{isBest && `${words.newBest}. `}{passed ? t.level(level.id) : words.missing(level.orders - stats.served)}</p>
        <dl>{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        <div className={css.actions}>
          {onNext && <Button onClick={onNext}>{words.next}</Button>}
          <Button quiet={Boolean(onNext)} onClick={onAgain}>{words.again}</Button>
          <Button quiet onClick={onLeave}>{t.leave}</Button>
        </div>
      </Panel>
    </main>
  );
}
