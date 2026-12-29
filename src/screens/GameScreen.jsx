import { useCallback, useEffect, useMemo, useState } from 'react';
import Customer from '../components/game/Customer.jsx';
import Hud from '../components/game/Hud.jsx';
import JarTray from '../components/game/JarTray.jsx';
import PauseSheet from '../components/game/PauseSheet.jsx';
import Popup from '../components/game/Popup.jsx';
import SkyWindow from '../components/game/SkyWindow.jsx';
import Station from '../components/game/Station.jsx';
import { SHIFT_SECONDS } from '../config/constants.js';
import { DRINKS } from '../config/drinks.js';
import { stationPhase } from '../engine/engine.js';
import { useAutoPause } from '../hooks/useAutoPause.js';
import { useGame } from '../hooks/useGame.js';
import { useSettings } from '../hooks/useSettings.jsx';
import { useSound } from '../hooks/useSound.js';
import css from './GameScreen.module.css';

const SPOKEN = ['served', 'lost', 'overflow', 'noMatch', 'cupFull', 'noCup', 'closed'];
const CLOSING_MS = 1000;

export default function GameScreen({ shift, onClose, onLeave }) {
  const { settings } = useSettings();
  const sound = useSound(settings.sound);
  const [popup, setPopup] = useState(null);
  const play = useGame(shift, settings.relaxed, (event) => {
    sound.play(event.perfect ? 'perfect' : event.kind);
    if (SPOKEN.includes(event.kind)) setPopup(event);
  });
  const { game, status, pause } = play;
  useAutoPause(pause);

  useEffect(() => {
    if (status !== 'closed') return undefined;
    const timer = setTimeout(() => onClose({ shiftId: shift.id, score: game.score, stats: { ...game.stats } }), CLOSING_MS);
    return () => clearTimeout(timer);
  }, [status, game, shift, onClose]);

  const { brew, hold } = sound;
  const pouring = game.over ? '' : game.stations
    .flatMap((s, i) => (['pouring', 'ready'].includes(stationPhase(s)) ? [i] : []))
    .join();
  useEffect(() => { brew(pouring ? pouring.split(',').map(Number) : []); }, [brew, pouring]);
  useEffect(() => { if (status === 'paused') hold(); }, [hold, status]);

  const begin = useCallback((action) => () => { sound.unlock(); setPopup(null); action(); }, [sound]);
  const jars = useMemo(() => DRINKS.slice(0, shift.jars), [shift]);
  const seconds = Math.ceil(game.timeLeft);
  const covered = status === 'ready' || status === 'paused';
  return (
    <main className={css.game}>
      <div className={css.board} inert={covered}>
        <div className={css.window}>
          <SkyWindow progress={1 - seconds / SHIFT_SECONDS} />
          <Hud seconds={seconds} score={game.score} onPause={pause} />
          <ul className={css.queue}>{game.customers.map((customer, place) => <Customer key={place} customer={customer} />)}</ul>
        </div>
        <div className={css.machine}>
          <Popup event={popup} />
          {game.stations.map((station, i) => (
            <Station key={i} index={i} station={station} selected={game.selected === i} onKnob={play.pressKnob} onCup={play.tapCup} />
          ))}
        </div>
        <JarTray drinks={jars} onAdd={play.addIngredient} />
      </div>
      {covered && (
        <PauseSheet
          key={status} shift={shift} paused={status === 'paused'}
          onStart={begin(play.start)} onRestart={begin(play.restart)} onLeave={onLeave}
        />
      )}
    </main>
  );
}
