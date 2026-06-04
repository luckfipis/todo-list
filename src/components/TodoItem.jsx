import React from 'react';
import { useTodoContext } from '../context/TodoContext';
import styles from './TodoItem.module.css';

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodoContext();

  return (
    <li className={`${styles.item} ${todo.done ? styles.done : ''}`}>
      <button
        className={styles.check}
        onClick={() => toggleTodo(todo.id)}
        aria-label={todo.done ? 'Desmarcar tarefa' : 'Marcar como concluída'}
        aria-pressed={todo.done}
      >
        {todo.done && (
          <svg viewBox="0 0 12 10" fill="none" className={styles.checkIcon}>
            <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <span className={styles.text}>{todo.text}</span>

      <button
        className={styles.remove}
        onClick={() => removeTodo(todo.id)}
        aria-label="Remover tarefa"
      >
        <svg viewBox="0 0 14 14" fill="none" width="14" height="14">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </li>
  );
}

export default React.memo(TodoItem);
