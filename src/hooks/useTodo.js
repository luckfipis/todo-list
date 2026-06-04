import { useState, useCallback } from 'react';

// ── useInput ─────────────────────────────────────────────────────────────────
// Encapsula todo o controle de um campo de texto com validação simples
export function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue);
  const [error, setError]  = useState('');

  const onChange = useCallback((e) => {
    setValue(e.target.value);
    if (e.target.value.trim()) setError('');
  }, []);

  const reset = useCallback(() => {
    setValue('');
    setError('');
  }, []);

  const validate = useCallback(() => {
    if (!value.trim()) {
      setError('Digite uma tarefa antes de adicionar.');
      return false;
    }
    if (value.trim().length < 3) {
      setError('A tarefa deve ter pelo menos 3 caracteres.');
      return false;
    }
    return true;
  }, [value]);

  return { value, error, onChange, reset, validate };
}

// ── useFilter ────────────────────────────────────────────────────────────────
// Gerencia o filtro ativo e filtra a lista
export function useFilter(todos) {
  const [filter, setFilter] = useState('all');

  const filtered = (() => {
    if (filter === 'done')    return todos.filter(t => t.done);
    if (filter === 'pending') return todos.filter(t => !t.done);
    return todos;
  })();

  return { filter, setFilter, filtered };
}
