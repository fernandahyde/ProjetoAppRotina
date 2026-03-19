import React from 'react';
import { useApp } from '../context/AppContext';

const tabs = [
  {
    id: 'home',
    label: 'Início',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
          fill={active ? 'var(--rose-600)' : 'var(--muted-light)'}
        />
        <path d="M9 21V12h6v9" fill={active ? 'var(--bg)' : 'var(--bg)'} />
      </svg>
    ),
  },
  {
    id: 'checkin',
    label: 'Humor',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" fill={active ? 'var(--rose-50)' : 'var(--border)'} />
        <circle cx="9" cy="10.5" r="1.2" fill={active ? 'var(--rose-600)' : 'var(--muted-light)'} />
        <circle cx="15" cy="10.5" r="1.2" fill={active ? 'var(--rose-600)' : 'var(--muted-light)'} />
        <path
          d="M8.5 14.5c1 1.3 5 1.3 7 0"
          stroke={active ? 'var(--rose-600)' : 'var(--muted-light)'}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: 'tasks',
    label: 'Tarefas',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4"
          fill={active ? 'var(--rose-50)' : 'var(--border)'}
          stroke={active ? 'var(--rose-600)' : 'transparent'}
          strokeWidth="1"
        />
        <path
          d="M8 12l2.5 2.5L16 9"
          stroke={active ? 'var(--rose-600)' : 'var(--muted-light)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'achievements',
    label: 'Conquistas',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"
          fill={active ? 'var(--rose-600)' : 'var(--muted-light)'}
        />
      </svg>
    ),
  },
];

const styles = {
  nav: {
    position: 'sticky',
    bottom: 0,
    background: 'rgba(253,248,244,0.97)',
    borderTop: '1px solid var(--border)',
    padding: '10px 0 20px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 100,
    flexShrink: 0,
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    background: 'none',
    border: 'none',
    padding: '4px 16px',
    transition: 'transform 0.15s',
    cursor: 'pointer',
  },
};

export default function NavBar() {
  const { activeTab, setActiveTab } = useApp();

  return (
    <nav style={styles.nav}>
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            style={{
              ...styles.item,
              transform: active ? 'scale(1)' : 'scale(1)',
            }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon(active)}
            <span style={{
              fontSize: 10,
              fontWeight: 700,
              color: active ? 'var(--rose-600)' : 'var(--muted)',
              transition: 'color 0.2s',
            }}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
