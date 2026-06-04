import React from 'react';
import { TodoProvider, useTodoContext } from './context/TodoContext';
import { useFilter } from './hooks/useTodo';
import TodoForm    from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList    from './components/TodoList';
import StatsBar    from './components/StatsBar';
import styles from './App.module.css';

// Inner component usa o context
function TodoApp() {
  const { todos } = useTodoContext();
  const { filter, setFilter, filtered } = useFilter(todos);

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoAccent}>✦</span>
          <span>todo</span>
          <span className={styles.logoBold}>list</span>
        </div>
        <p className={styles.tagline}>Organizado. Focado. Produtivo.</p>
      </header>

      {/* Card principal */}
      <section className={styles.card}>
        <TodoForm />
        <div className={styles.divider} />
        <StatsBar />
        <div className={styles.divider} />
        <TodoFilters filter={filter} setFilter={setFilter} />
        <TodoList todos={filtered} />
      </section>

      <footer className={styles.footer}>
        Feito com React · Hooks · Context API · Memoization
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}
