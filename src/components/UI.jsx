import React, { useState } from 'react';

/* ─── Section Title ─── */
export function SectionTitle({ children, action, onAction }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 20px',
      margin: '20px 0 10px',
    }}>
      <span style={{
        fontSize: 11,
        fontWeight: 800,
        color: 'var(--muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.8px',
      }}>
        {children}
      </span>
      {action && (
        <button
          onClick={onAction}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--rose-600)',
            cursor: 'pointer',
          }}
        >
          {action}
        </button>
      )}
    </div>
  );
}

/* ─── Task Card ─── */
export function TaskCard({ task, onToggle, onDelete, style }) {
  const [pressing, setPressing] = useState(false);

  return (
    <div
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--r-lg)',
        border: '1px solid var(--border)',
        padding: '13px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        transition: 'transform 0.15s, box-shadow 0.15s',
        transform: pressing ? 'scale(0.98)' : 'scale(1)',
        ...style,
      }}
    >
      <div
        onClick={() => onToggle(task.id)}
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          border: task.done ? 'none' : '2px solid var(--border)',
          background: task.done ? 'var(--sage-400)' : 'transparent',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          cursor: 'pointer',
        }}
      >
        {task.done && (
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <div
        style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
        onMouseDown={() => setPressing(true)}
        onMouseUp={() => setPressing(false)}
        onMouseLeave={() => setPressing(false)}
        onClick={() => onToggle(task.id)}
      >
        <div style={{
          fontSize: 14,
          fontWeight: 600,
          color: task.done ? 'var(--muted)' : 'var(--text)',
          textDecoration: task.done ? 'line-through' : 'none',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {task.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>
            {task.timeIcon} {task.time}
          </span>
          <span style={{
            fontSize: 10,
            fontWeight: 700,
            padding: '2px 7px',
            borderRadius: 6,
            background: task.tagStyle.bg,
            color: task.tagStyle.color,
          }}>
            {task.tag}
          </span>
        </div>
      </div>
      {onDelete && (
        <button
          onClick={() => onDelete(task.id)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            color: 'var(--muted-light)',
            fontSize: 16,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

/* ─── Habit Card ─── */
export function HabitCard({ habit, onToggle }) {
  return (
    <div
      onClick={() => onToggle(habit.id)}
      style={{
        background: habit.bg,
        borderRadius: 'var(--r-lg)',
        padding: '14px',
        cursor: 'pointer',
        border: `1.5px solid ${habit.done ? habit.barColor : 'transparent'}`,
        transition: 'transform 0.15s, border-color 0.2s',
      }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ fontSize: 22, marginBottom: 8 }}>{habit.icon}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: habit.color }}>{habit.name}</div>
      <div style={{ fontSize: 11, color: habit.color, opacity: 0.75, marginTop: 3 }}>
        🔥 {habit.streak} dias
      </div>
      <div style={{
        width: '100%',
        height: 4,
        borderRadius: 4,
        background: 'rgba(0,0,0,0.08)',
        marginTop: 10,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          borderRadius: 4,
          background: habit.barColor,
          width: `${habit.done ? 100 : habit.progress}%`,
          transition: 'width 0.4s ease',
        }} />
      </div>
    </div>
  );
}

/* ─── Pill Button ─── */
export function PillButton({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flexShrink: 0,
        padding: '6px 14px',
        borderRadius: 'var(--r-full)',
        fontSize: 12,
        fontWeight: 700,
        border: `1.5px solid ${active ? 'var(--rose-100)' : 'var(--border)'}`,
        background: active ? 'var(--rose-50)' : 'var(--surface)',
        color: active ? 'var(--rose-600)' : 'var(--muted)',
        cursor: 'pointer',
        transition: 'all 0.2s',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </button>
  );
}

/* ─── Progress Bar ─── */
export function ProgressBar({ value, color = 'var(--rose-100)', fillColor = 'var(--rose-400)', height = 10 }) {
  return (
    <div style={{
      background: color,
      borderRadius: height,
      height,
      overflow: 'hidden',
    }}>
      <div style={{
        height: '100%',
        borderRadius: height,
        background: fillColor,
        width: `${Math.min(100, Math.max(0, value))}%`,
        transition: 'width 0.5s ease',
      }} />
    </div>
  );
}

/* ─── Card wrapper ─── */
export function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: 'var(--r-lg)',
      border: '1px solid var(--border)',
      padding: '14px 16px',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ─── Scrollable content area ─── */
export function ScrollArea({ children }) {
  return (
    <div style={{
      flex: 1,
      overflowY: 'auto',
      paddingBottom: 24,
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
    }}>
      {children}
    </div>
  );
}

/* ─── Page header ─── */
export function PageHeader({ title, titleEm, subtitle }) {
  return (
    <div style={{ padding: '16px 20px 4px' }}>
      <h1 style={{
        fontFamily: 'var(--ff-serif)',
        fontSize: 22,
        fontWeight: 500,
        color: 'var(--text)',
        lineHeight: 1.3,
      }}>
        {title} {titleEm && <em style={{ color: 'var(--rose-600)', fontStyle: 'italic' }}>{titleEm}</em>}
      </h1>
      {subtitle && (
        <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>{subtitle}</p>
      )}
    </div>
  );
}

/* ─── CTA Button ─── */
export function CTAButton({ children, onClick, color = 'var(--rose-600)', disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        background: disabled ? 'var(--border)' : color,
        color: 'white',
        border: 'none',
        borderRadius: 'var(--r-lg)',
        padding: '16px',
        fontSize: 15,
        fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'transform 0.15s, opacity 0.15s',
        opacity: disabled ? 0.6 : 1,
      }}
      onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.98)')}
      onMouseUp={e => !disabled && (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={e => !disabled && (e.currentTarget.style.transform = 'scale(1)')}
    >
      {children}
    </button>
  );
}
