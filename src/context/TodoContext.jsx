import React, { createContext, useContext, useReducer, useMemo } from 'react';

// ── Estado inicial ──────────────────────────────────────────────────────────
const STORAGE_KEY = 'todo-react-avancado';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ── Reducer ─────────────────────────────────────────────────────────────────
function todoReducer(state, action) {
  let next;
  switch (action.type) {
    case 'ADD':
      next = [...state, { id: Date.now(), text: action.payload, done: false, createdAt: new Date().toISOString() }];
      break;
    case 'TOGGLE':
      next = state.map(t => t.id === action.payload ? { ...t, done: !t.done } : t);
      break;
    case 'REMOVE':
      next = state.filter(t => t.id !== action.payload);
      break;
    case 'CLEAR_DONE':
      next = state.filter(t => !t.done);
      break;
    default:
      return state;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

// ── Context ──────────────────────────────────────────────────────────────────
const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, [], loadFromStorage);

  const addTodo    = (text)  => dispatch({ type: 'ADD',    payload: text });
  const toggleTodo = (id)    => dispatch({ type: 'TOGGLE', payload: id });
  const removeTodo = (id)    => dispatch({ type: 'REMOVE', payload: id });
  const clearDone  = ()      => dispatch({ type: 'CLEAR_DONE' });

  // Estatísticas memoizadas
  const stats = useMemo(() => ({
    total:   todos.length,
    done:    todos.filter(t => t.done).length,
    pending: todos.filter(t => !t.done).length,
  }), [todos]);

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, removeTodo, clearDone, stats }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodoContext must be used inside <TodoProvider>');
  return ctx;
}
