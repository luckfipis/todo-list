import React from 'react';
import { useTodoContext } from '../context/TodoContext';
import { useInput } from '../hooks/useTodo';
import styles from './TodoForm.module.css';

function TodoForm() {
  const { addTodo } = useTodoContext();
  const { value, error, onChange, reset, validate } = useInput('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    addTodo(value.trim());
    reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.inputRow}>
        <input
          className={`${styles.input} ${error ? styles.inputError : ''}`}
          type="text"
          placeholder="Nova tarefa…"
          value={value}
          onChange={onChange}
          maxLength={120}
          aria-label="Nova tarefa"
        />
        <button className={styles.btn} type="submit" aria-label="Adicionar tarefa">
          <span className={styles.btnPlus}>＋</span>
          <span>Adicionar</span>
        </button>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </form>
  );
}

export default React.memo(TodoForm);
