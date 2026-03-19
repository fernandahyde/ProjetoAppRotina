import { useState, useEffect } from 'react';

/**
 * useLocalStorage — estado persistido no localStorage.
 * Funciona exatamente como useState, mas sincroniza com a chave fornecida.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // quota exceeded ou modo privado — falha silenciosamente
    }
  }, [key, value]);

  return [value, setValue];
}

/**
 * Retorna a data de hoje no formato "YYYY-MM-DD"
 */
export function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}
