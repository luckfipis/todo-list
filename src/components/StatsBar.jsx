import React from 'react';
import { useTodoContext } from '../context/TodoContext';
import styles from './StatsBar.module.css';

function StatsBar() {
  const { stats } = useTodoContext();

  const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className={styles.bar}>
      <div className={styles.numbers}>
        <span className={styles.stat}>
          <strong>{stats.pending}</strong> pendente{stats.pending !== 1 ? 's' : ''}
        </span>
        <span className={styles.sep}>·</span>
        <span className={styles.stat}>
          <strong>{stats.done}</strong> concluída{stats.done !== 1 ? 's' : ''}
        </span>
        <span className={styles.sep}>·</span>
        <span className={`${styles.stat} ${styles.pct}`}>{pct}%</span>
      </div>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

export default React.memo(StatsBar);
