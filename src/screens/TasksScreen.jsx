import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TaskCard, PillButton, ScrollArea, PageHeader, CTAButton } from '../components/UI';

const filters = ['Todas', 'Hoje', 'Amanhã', 'Trabalho', 'Bem-estar', 'Pessoal', 'Saúde'];

const tagOptions = [
  { label: 'Trabalho', style: { bg: 'var(--sky-50)', color: 'var(--sky-600)' } },
  { label: 'Bem-estar', style: { bg: 'var(--sage-50)', color: 'var(--sage-600)' } },
  { label: 'Saúde', style: { bg: 'var(--sage-50)', color: 'var(--sage-600)' } },
  { label: 'Pessoal', style: { bg: 'var(--rose-50)', color: 'var(--rose-600)' } },
];

const periodOptions = [
  { label: 'Hoje', value: 'today' },
  { label: 'Amanhã', value: 'tomorrow' },
];

function AddTaskModal({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [tag, setTag] = useState(tagOptions[0]);
  const [period, setPeriod] = useState('today');
  const [time, setTime] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      tag: tag.label,
      tagStyle: tag.style,
      time: time || (period === 'today' ? 'Hoje' : 'Amanhã'),
      timeIcon: period === 'today' ? '📌' : '📅',
      period,
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(58,53,48,0.5)',
      display: 'flex',
      alignItems: 'flex-end',
      zIndex: 200,
      maxWidth: 390,
      margin: '0 auto',
    }}
    onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: 'var(--bg)',
        borderRadius: '20px 20px 0 0',
        padding: '20px 20px 32px',
        width: '100%',
        animation: 'fadeUp 0.3s ease',
      }}>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>Nova tarefa</div>

        <input
          autoFocus
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nome da tarefa..."
          style={{
            width: '100%',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)',
            padding: '12px 14px',
            fontSize: 14,
            color: 'var(--text)',
            outline: 'none',
            marginBottom: 12,
          }}
        />

        <input
          value={time}
          onChange={e => setTime(e.target.value)}
          placeholder="Horário (ex: 14h00)"
          style={{
            width: '100%',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-md)',
            padding: '12px 14px',
            fontSize: 14,
            color: 'var(--text)',
            outline: 'none',
            marginBottom: 14,
          }}
        />

        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>CATEGORIA</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          {tagOptions.map(t => (
            <button
              key={t.label}
              onClick={() => setTag(t)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--r-full)',
                fontSize: 12,
                fontWeight: 700,
                border: `1.5px solid ${tag.label === t.label ? t.style.color : 'var(--border)'}`,
                background: tag.label === t.label ? t.style.bg : 'var(--surface)',
                color: tag.label === t.label ? t.style.color : 'var(--muted)',
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>QUANDO</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {periodOptions.map(p => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: 'var(--r-md)',
                fontSize: 13,
                fontWeight: 700,
                border: `1.5px solid ${period === p.value ? 'var(--rose-100)' : 'var(--border)'}`,
                background: period === p.value ? 'var(--rose-50)' : 'var(--surface)',
                color: period === p.value ? 'var(--rose-600)' : 'var(--muted)',
                cursor: 'pointer',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <CTAButton onClick={handleAdd} disabled={!name.trim()}>
          Adicionar tarefa
        </CTAButton>
      </div>
    </div>
  );
}

export default function TasksScreen() {
  const { tasks, toggleTask, addTask, deleteTask } = useApp();
  const [activeFilter, setActiveFilter] = useState('Todas');
  const [showModal, setShowModal] = useState(false);

  const filtered = tasks.filter(task => {
    if (activeFilter === 'Todas') return true;
    if (activeFilter === 'Hoje') return task.period === 'today';
    if (activeFilter === 'Amanhã') return task.period === 'tomorrow';
    return task.tag === activeFilter;
  });

  const done = filtered.filter(t => t.done).length;

  return (
    <>
      <ScrollArea>
        <PageHeader
          title="Suas"
          titleEm="tarefas"
          subtitle={`${done} concluída${done !== 1 ? 's' : ''} · ${filtered.length - done} pendente${filtered.length - done !== 1 ? 's' : ''}`}
        />

        <div style={{
          display: 'flex',
          gap: 8,
          padding: '12px 20px',
          overflowX: 'auto',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}>
          {filters.map(f => (
            <PillButton
              key={f}
              active={activeFilter === f}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </PillButton>
          ))}
        </div>

        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: 'var(--muted)',
            }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>✨</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Nenhuma tarefa aqui</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>Que tal adicionar uma nova?</div>
            </div>
          ) : (
            filtered.map(task => (
              <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
            ))
          )}
          <div style={{ height: 80 }} />
        </div>
      </ScrollArea>

      {/* FAB */}
      <button
        onClick={() => setShowModal(true)}
        style={{
          position: 'fixed',
          bottom: 90,
          right: 'calc(50% - 195px + 20px)',
          width: 50,
          height: 50,
          borderRadius: '50%',
          background: 'var(--rose-600)',
          color: 'white',
          fontSize: 24,
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(153,53,86,0.4)',
          zIndex: 50,
          transition: 'transform 0.15s',
        }}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(0.92)'}
        onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        +
      </button>

      {showModal && (
        <AddTaskModal
          onAdd={addTask}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
