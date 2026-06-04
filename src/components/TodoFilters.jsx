import React, { useMemo } from 'react';
import { useTodoContext } from '../context/TodoContext';
import styles from './TodoFilters.module.css';

const FILTERS = [
  { key: 'all',     label: 'Todas'     },
  { key: 'pending', label: 'Pendentes' },
  { key: 'done',    label: 'Concluídas'},
];

function TodoFilters({ filter, setFilter }) {
  const { stats, clearDone } = useTodoContext();

  const badges = useMemo(() => ({
    all:     stats.total,
    pending: stats.pending,
    done:    stats.done,
  }), [stats]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs} role="tablist" aria-label="Filtrar tarefas">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            className={`${styles.tab} ${filter === key ? styles.active : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
            <span className={`${styles.badge} ${filter === key ? styles.badgeActive : ''}`}>
              {badges[key]}
            </span>
          </button>
        ))}
      </div>

      {stats.done > 0 && (
        <button className={styles.clearBtn} onClick={clearDone} title="Remover todas concluídas">
          Limpar concluídas
        </button>
      )}
    </div>
  );
}

export default React.memo(TodoFilters);
