import { useCallback, useState } from 'react';
import UpdateBanner from './components/UpdateBanner.jsx';
import { SHIFTS } from './config/shifts.js';
import { starsFor } from './engine/scoring.js';
import { readStore, writeStore } from './hooks/storage.js';
import { useProgress } from './hooks/useProgress.js';
import { useRoute } from './hooks/useRoute.js';
import GameScreen from './screens/GameScreen.jsx';
import HowToScreen from './screens/HowToScreen.jsx';
import ResultsScreen from './screens/ResultsScreen.jsx';
import ShiftsScreen from './screens/ShiftsScreen.jsx';

const shiftById = (id) => SHIFTS.find((s) => s.id === id);

export default function App() {
  const { route, go } = useRoute();
  const progress = useProgress();
  const { record, isOpen } = progress;
  const [result, setResult] = useState(null);
  const [afterHowTo, setAfterHowTo] = useState(null);

  const play = (id) => {
    if (readStore().seenHowTo) return go(`shift-${id}`);
    setAfterHowTo(id);
    return go('how');
  };
  const finishHowTo = () => {
    writeStore({ seenHowTo: true });
    go(afterHowTo ? `shift-${afterHowTo}` : '');
    setAfterHowTo(null);
  };
  const close = useCallback(({ shiftId, score, stats }) => {
    const stars = starsFor(score, shiftById(shiftId).stars);
    setResult({ shiftId, score, stars, stats, isBest: record(shiftId, score, stars) });
    go('results');
  }, [record, go]);
  const leave = () => go('');

  let screen = <ShiftsScreen progress={progress} onPlay={play} onHowTo={() => { setAfterHowTo(null); go('how'); }} />;
  if (route.screen === 'how') screen = <HowToScreen onDone={finishHowTo} />;
  if (route.screen === 'game' && shiftById(route.shiftId) && isOpen(route.shiftId)) {
    screen = <GameScreen key={route.shiftId} shift={shiftById(route.shiftId)} onClose={close} onLeave={leave} />;
  }
  if (route.screen === 'results' && result) {
    const next = result.shiftId + 1;
    screen = (
      <ResultsScreen
        result={result} shift={shiftById(result.shiftId)} onLeave={leave} onAgain={() => go(`shift-${result.shiftId}`)}
        onNext={shiftById(next) && isOpen(next) ? () => go(`shift-${next}`) : null}
      />
    );
  }
  return (
    <>
      {screen}
      <UpdateBanner visible={route.screen !== 'game'} />
    </>
  );
}
