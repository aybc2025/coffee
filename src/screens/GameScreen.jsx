import { useCallback, useEffect, useMemo, useState } from 'react';
import Countdown from '../components/game/Countdown.jsx';
import Header from '../components/game/Header.jsx';
import JarTray from '../components/game/JarTray.jsx';
import Machine from '../components/game/Machine.jsx';
import PausePanel from '../components/game/PausePanel.jsx';
import Popup from '../components/game/Popup.jsx';
import TicketRails from '../components/game/TicketRails.jsx';
import WalkButton from '../components/game/WalkButton.jsx';
import { DRINKS } from '../config/drinks.js';
import { useAutoPause } from '../hooks/useAutoPause.js';
import { useGame } from '../hooks/useGame.js';
import { useSettings } from '../hooks/useSettings.jsx';
import css from './GameScreen.module.css';

const CLOSING_MS = 1200;

// The rooms keep their places in every language: tickets on the left, machine on the right.
export default function GameScreen({ level, sound, onClose, onLeave }) {
  const { settings } = useSettings();
  const [popup, setPopup] = useState(null);
  const [room, setRoom] = useState('tickets');
  const play = useGame(level, settings.relaxed, (event) => {
    sound.play(event.kind);
    if (event.kind === 'go') sound.music(true);
    if (event.nonce) setPopup(event);
  });
  const { game, status, pause } = play;
  const paused = status === 'paused';
  useAutoPause(pause);

  useEffect(() => { if (paused) sound.hold(); }, [paused, sound]);
  useEffect(() => () => { sound.music(false); }, [sound]);
  useEffect(() => {
    if (status !== 'closed') return undefined;
    sound.music(false);
    const { score, bonus, stats } = game;
    const timer = setTimeout(() => onClose({ levelId: level.id, score, bonus, stats: { ...stats } }), CLOSING_MS);
    return () => clearTimeout(timer);
  }, [status, game, level, onClose, sound]);

  const jars = useMemo(() => DRINKS.slice(0, level.jars), [level]);
  const walk = useCallback(() => {
    sound.play('walk');
    setRoom((now) => (now === 'tickets' ? 'machine' : 'tickets'));
  }, [sound]);
  const again = (action) => () => { sound.unlock(); action(); };
  const restart = () => { sound.music(false); setPopup(null); setRoom('tickets'); play.restart(); };

  const split = level.rooms === 2;
  const tickets = <TicketRails tickets={game.tickets} />;
  const machine = <Machine stations={game.stations} selected={game.selected} onKnob={play.pressKnob} onCup={play.tapCup} />;
  const shelf = <JarTray drinks={jars} onAdd={play.addIngredient} />;
  return (
    <main className={css.game} dir="ltr">
      <div className={css.all} inert={paused}>
        <Header seconds={Math.ceil(game.timeLeft)} score={game.score} onPause={pause} />
        {split ? (
          <div className={css.view}>
            <div className={css.rooms} data-room={room}>
              <div className={css.room} inert={room !== 'tickets'}>{tickets}<WalkButton to="machine" stations={game.stations} onWalk={walk} /></div>
              <div className={css.room} inert={room !== 'machine'}><div className={css.beside}>{machine}<WalkButton to="tickets" stations={game.stations} onWalk={walk} /></div>{shelf}</div>
            </div>
          </div>
        ) : <div className={css.single}>{tickets}{machine}{shelf}</div>}
        <Popup event={popup} />
      </div>
      {status === 'counting' && <Countdown count={play.count} />}
      {paused && <PausePanel level={level} onResume={again(play.resume)} onRestart={again(restart)} onLeave={onLeave} />}
    </main>
  );
}
