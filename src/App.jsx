import { useCallback, useState } from 'react';
import UpdateBanner from './components/UpdateBanner.jsx';
import { levelById } from './config/levels.js';
import { loadStore, writeStore } from './hooks/storage.js';
import { useProgress } from './hooks/useProgress.js';
import { useRoute } from './hooks/useRoute.js';
import { useSettings } from './hooks/useSettings.jsx';
import { useSound } from './hooks/useSound.js';
import BoardScreen from './screens/BoardScreen.jsx';
import GameScreen from './screens/GameScreen.jsx';
import HowToScreen from './screens/HowToScreen.jsx';
import ResultsScreen from './screens/ResultsScreen.jsx';

export default function App() {
  const { route, go } = useRoute();
  const { settings } = useSettings();
  const sound = useSound(settings);
  const progress = useProgress();
  const { record, cleared } = progress;
  const [result, setResult] = useState(null);
  const [afterHowTo, setAfterHowTo] = useState(null);

  const start = (id) => { sound.unlock(); go(`level-${id}`); };
  const play = (id) => {
    if (loadStore().seenHowTo) return start(id);
    setAfterHowTo(id);
    return go('how');
  };
  const finishHowTo = () => {
    writeStore({ seenHowTo: true });
    if (afterHowTo) start(afterHowTo);
    else go('');
    setAfterHowTo(null);
  };
  const close = useCallback((game) => {
    const passed = game.stats.served >= levelById(game.levelId).orders;
    setResult({ ...game, passed, isBest: record(game.levelId, game.score, passed) });
    go('results');
  }, [record, go]);
  const leave = () => go('');

  let screen = <BoardScreen progress={progress} onPlay={play} onHowTo={() => { setAfterHowTo(null); go('how'); }} />;
  if (route.screen === 'how') screen = <HowToScreen onDone={finishHowTo} />;
  if (route.screen === 'game' && levelById(route.levelId) && route.levelId <= cleared + 1) {
    screen = <GameScreen key={route.levelId} level={levelById(route.levelId)} sound={sound} onClose={close} onLeave={leave} />;
  }
  if (route.screen === 'results' && result) {
    const next = result.levelId + 1;
    screen = (
      <ResultsScreen
        result={result} level={levelById(result.levelId)} onLeave={leave} onAgain={() => start(result.levelId)}
        onNext={levelById(next) && next <= cleared + 1 ? () => start(next) : null}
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
