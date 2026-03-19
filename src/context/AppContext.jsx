import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { initialTasks, initialHabits, initialBadges, xpTitles } from '../data/initialData';
import { useLocalStorage, getTodayKey } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

const DAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/** Gera os últimos 7 dias para o calendário semanal */
function buildWeekDays(activeDays) {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const isToday = key === getTodayKey();
    return {
      label: DAY_LABELS[d.getDay()],
      today: isToday,
      done: !isToday && activeDays.includes(key),
    };
  });
}

/** Calcula streak a partir do histórico de dias ativos */
function calcStreak(activeDays) {
  if (!activeDays.length) return 0;
  const sorted = [...activeDays].sort((a, b) => (a > b ? -1 : 1));
  let streak = 0;
  let cursor = new Date();
  cursor.setDate(cursor.getDate() - 1); // começa ontem
  for (const day of sorted) {
    const expected = cursor.toISOString().slice(0, 10);
    if (day === expected) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (day < expected) {
      break;
    }
  }
  return streak;
}

/** Calcula XP e nível a partir de um total de pontos */
function calcXP(totalXP) {
  const XP_PER_LEVEL = 1000;
  const level = Math.floor(totalXP / XP_PER_LEVEL) + 1;
  const current = totalXP % XP_PER_LEVEL;
  const title = xpTitles[Math.min(level - 1, xpTitles.length - 1)];
  return { level, current, max: XP_PER_LEVEL, title };
}

export function AppProvider({ children }) {
  const [activeTab, setActiveTab] = useState('home');

  // ── Persistidos ──────────────────────────────────────────────
  const [tasks, setTasks] = useLocalStorage('rr_tasks', initialTasks);
  const [habits, setHabits] = useLocalStorage('rr_habits', initialHabits);
  const [badges, setBadges] = useLocalStorage('rr_badges', initialBadges);
  const [checkin, setCheckin] = useLocalStorage('rr_checkin', {
    mood: 2, energy: 62, focus: 55, note: '', savedAt: null,
  });
  const [totalXP, setTotalXP] = useLocalStorage('rr_xp', 730);
  const [activeDays, setActiveDays] = useLocalStorage('rr_active_days', [
    // seed: últimos 14 dias simulados
    ...Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (i + 1));
      return d.toISOString().slice(0, 10);
    }),
  ]);
  const [bestStreak, setBestStreak] = useLocalStorage('rr_best_streak', 21);

  // ── Derivados ────────────────────────────────────────────────
  const xp = calcXP(totalXP);
  const currentStreak = calcStreak(activeDays);
  const weekDays = buildWeekDays(activeDays);
  const streak = { current: currentStreak, best: Math.max(bestStreak, currentStreak) };

  // Marca hoje como dia ativo ao abrir o app
  useEffect(() => {
    const today = getTodayKey();
    if (!activeDays.includes(today)) {
      setActiveDays(prev => [...prev, today]);
    }
  }, []); // eslint-disable-line

  // Atualiza best streak quando streak atual cresce
  useEffect(() => {
    if (currentStreak > bestStreak) setBestStreak(currentStreak);
  }, [currentStreak]); // eslint-disable-line

  // ── Ações ────────────────────────────────────────────────────
  const toggleTask = useCallback((id) => {
    setTasks(prev => {
      const updated = prev.map(t => {
        if (t.id !== id) return t;
        const nowDone = !t.done;
        if (nowDone) setTotalXP(xp => xp + 20); // +20 XP por tarefa
        else setTotalXP(xp => Math.max(0, xp - 20));
        return { ...t, done: nowDone };
      });
      return updated;
    });
  }, []); // eslint-disable-line

  const toggleHabit = useCallback((id) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const nowDone = !h.done;
      if (nowDone) {
        setTotalXP(xp => xp + 15); // +15 XP por hábito
        // Incrementa streak do hábito
        return { ...h, done: true, streak: h.streak + 1, progress: Math.min(100, h.progress + 15) };
      }
      return { ...h, done: false, streak: Math.max(0, h.streak - 1), progress: Math.max(0, h.progress - 15) };
    }));
  }, []); // eslint-disable-line

  const addTask = useCallback((task) => {
    setTasks(prev => [...prev, { ...task, id: Date.now(), done: false }]);
  }, []); // eslint-disable-line

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []); // eslint-disable-line

  const saveCheckin = useCallback((data) => {
    const isNew = !checkin.savedAt || checkin.savedAt !== getTodayKey();
    setCheckin({ ...data, savedAt: getTodayKey() });
    if (isNew) setTotalXP(xp => xp + 10); // +10 XP por check-in diário
  }, [checkin.savedAt]); // eslint-disable-line

  // Desbloqueia badges baseado em conquistas
  useEffect(() => {
    setBadges(prev => prev.map(b => {
      if (b.unlocked) return b;
      if (b.id === 1 && habits.find(h => h.id === 1)?.streak >= 10) return { ...b, unlocked: true };
      if (b.id === 2 && habits.find(h => h.id === 3)?.streak >= 5) return { ...b, unlocked: true };
      if (b.id === 3 && currentStreak >= 7) return { ...b, unlocked: true };
      if (b.id === 4 && currentStreak >= 30) return { ...b, unlocked: true };
      if (b.id === 5 && xp.level >= 10) return { ...b, unlocked: true };
      if (b.id === 6 && habits.find(h => h.id === 4)?.streak >= 21) return { ...b, unlocked: true };
      return b;
    }));
  }, [habits, currentStreak, xp.level]); // eslint-disable-line

  const completedToday = tasks.filter(t => t.done).length;
  const totalToday = tasks.filter(t => t.period === 'today').length || tasks.length;
  const checkinDoneToday = checkin.savedAt === getTodayKey();

  return (
    <AppContext.Provider value={{
      activeTab, setActiveTab,
      tasks, toggleTask, addTask, deleteTask,
      habits, toggleHabit,
      badges,
      checkin, saveCheckin, checkinDoneToday,
      xp, streak, weekDays,
      completedToday, totalToday,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
