import React, { useMemo } from 'react';
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

function TodoList({ todos }) {
  // Memoize: só recalcula quando a lista muda
  const items = useMemo(
    () => todos.map(todo => <TodoItem key={todo.id} todo={todo} />),
    [todos]
  );

  if (todos.length === 0) {
    return (
      <div className={styles.empty} role="status">
        <span className={styles.emptyIcon}>✦</span>
        <p>Nenhuma tarefa aqui.</p>
        <p className={styles.emptySub}>Adicione uma acima para começar!</p>
      </div>
    );
  }

  return (
    <ul className={styles.list} aria-label="Lista de tarefas">
      {items}
    </ul>
  );
}

export default React.memo(TodoList);
