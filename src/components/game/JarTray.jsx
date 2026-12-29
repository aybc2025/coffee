import { memo } from 'react';
import DrinkIcon from '../../art/DrinkIcon.jsx';
import { useSettings } from '../../hooks/useSettings.jsx';
import css from './JarTray.module.css';

function JarTray({ drinks, onAdd }) {
  const { t } = useSettings();
  return (
    <div className={css.shelf}>
      {drinks.map((drink) => (
        <button key={drink} type="button" className={css.jar} data-jar={drink} onClick={() => onAdd(drink)}>
          <span className={css.glass}><DrinkIcon drink={drink} /></span>
          {t.drinks[drink]}
        </button>
      ))}
    </div>
  );
}

export default memo(JarTray);
