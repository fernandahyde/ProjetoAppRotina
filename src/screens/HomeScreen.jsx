import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TaskCard, HabitCard, SectionTitle, ScrollArea, PageHeader, ProgressBar } from '../components/UI';
import { moodOptions, energyLabels } from '../data/initialData';

function XPToast({ visible }) {
  if (!visible) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 60,
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--sage-600)',
      color: 'white',
      fontSize: 13,
      fontWeight: 700,
      padding: '8px 18px',
      borderRadius: 'var(--r-full)',
      zIndex: 300,
      animation: 'fadeUp 0.3s ease',
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
    }}>
      ✨ +20 XP
    </div>
  );
}

function MoodStrip({ checkin, checkinDoneToday, onEdit }) {
  const mood = moodOptions[checkin.mood];
  const energyIdx = Math.min(6, Math.floor(checkin.energy / 15));
  const energyLabel = energyLabels[energyIdx];

  return (
    <div style={{
      margin: '12px 20px',
      background: checkinDoneToday ? 'var(--rose-50)' : 'var(--amber-50)',
      borderRadius: 'var(--r-xl)',
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}>
      <span style={{ fontSize: 30 }}>{mood.emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={{
          fontSize: 13,
          fontWeight: 700,
          color: checkinDoneToday ? 'var(--rose-600)' : 'var(--amber-600)',
        }}>
          {checkinDoneToday ? 'Check-in de hoje' : '⚠️ Check-in pendente'}
        </div>
        <div style={{
          fontSize: 12,
          color: checkinDoneToday ? 'var(--rose-400)' : 'var(--amber-400)',
          marginTop: 1,
        }}>
          {checkinDoneToday
            ? `${mood.label} · Energia ${energyLabel.toLowerCase()}`
            : 'Registre como você está se sentindo'}
        </div>
      </div>
      <button
        onClick={onEdit}
        style={{
          background: checkinDoneToday ? 'var(--rose-600)' : 'var(--amber-600)',
          color: 'white',
          border: 'none',
          borderRadius: 10,
          padding: '7px 14px',
          fontSize: 12,
          fontWeight: 700,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        {checkinDoneToday ? 'Editar' : 'Fazer'}
      </button>
    </div>
  );
}

function EnergySection({ energy }) {
  const idx = Math.min(6, Math.floor(energy / 15));
  const label = energyLabels[idx];
  const emojis = ['😩', '😓', '😐', '🌱', '✨', '⚡', '🔥'];

  return (
    <div style={{ padding: '0 20px' }}>
      <ProgressBar
        value={energy}
        color="var(--rose-50)"
        fillColor="var(--rose-100)"
        height={10}
      />
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 5,
        fontSize: 12,
        color: 'var(--muted)',
      }}>
        <span>{emojis[idx]} {label}</span>
        <span>{energy}%</span>
      </div>
    </div>
  );
}

export default function HomeScreen() {
  const { tasks, toggleTask, habits, toggleHabit, checkin, checkinDoneToday, setActiveTab, completedToday, totalToday } = useApp();
  const [showXP, setShowXP] = useState(false);
  const todayTasks = tasks.filter(t => t.period === 'today');

  const handleToggleTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task.done) {
      setShowXP(true);
      setTimeout(() => setShowXP(false), 1500);
    }
    toggleTask(id);
  };

  return (
    <ScrollArea>
      <XPToast visible={showXP} />

      <PageHeader
        title="Olá,"
        titleEm="Ana ✨"
        subtitle={new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
      />

      {/* Progress summary */}
      <div style={{
        margin: '12px 20px 0',
        background: 'var(--surface)',
        borderRadius: 'var(--r-lg)',
        border: '1px solid var(--border)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: completedToday === totalToday ? 'var(--sage-50)' : 'var(--rose-50)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          flexShrink: 0,
        }}>
          {completedToday === totalToday ? '🎉' : '📋'}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>
            {completedToday} de {totalToday} tarefas concluídas
          </div>
          <div style={{ marginTop: 5 }}>
            <ProgressBar
              value={totalToday > 0 ? (completedToday / totalToday) * 100 : 0}
              color="var(--border)"
              fillColor="var(--sage-400)"
              height={6}
            />
          </div>
        </div>
      </div>

      <MoodStrip
        checkin={checkin}
        checkinDoneToday={checkinDoneToday}
        onEdit={() => setActiveTab('checkin')}
      />

      <SectionTitle>Nível de energia</SectionTitle>
      <EnergySection energy={checkin.energy} />

      <SectionTitle action="Ver todas" onAction={() => setActiveTab('tasks')}>
        Tarefas de hoje
      </SectionTitle>
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {todayTasks.slice(0, 4).map(task => (
          <TaskCard key={task.id} task={task} onToggle={handleToggleTask} />
        ))}
      </div>

      <SectionTitle action="Gerenciar" onAction={() => setActiveTab('achievements')}>
        Micro-hábitos
      </SectionTitle>
      <div style={{
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
      }}>
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />
        ))}
      </div>
    </ScrollArea>
  );
}
