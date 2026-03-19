import React from 'react';

const styles = {
  shell: {
    maxWidth: 390,
    minHeight: '100vh',
    margin: '0 auto',
    background: 'var(--bg)',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    boxShadow: '0 0 60px rgba(0,0,0,0.18)',
  },
  statusBar: {
    padding: '10px 20px 6px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--muted)',
    flexShrink: 0,
  },
  statusIcons: {
    display: 'flex',
    gap: 5,
    alignItems: 'center',
  },
};

function BatteryIcon() {
  return (
    <svg width="22" height="10" viewBox="0 0 22 10">
      <rect x="0" y="1" width="19" height="8" rx="2" fill="none" stroke="var(--muted)" strokeWidth="1"/>
      <rect x="19.5" y="3" width="2" height="4" rx="1" fill="var(--muted)"/>
      <rect x="1" y="2" width="13" height="6" rx="1" fill="var(--muted)"/>
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10">
      <path d="M7 2C9.2 2 11.2 3 12.6 4.6L14 3C12.2 1.1 9.7 0 7 0 4.3 0 1.8 1.1 0 3l1.4 1.6C2.8 3 4.8 2 7 2z" fill="var(--muted)"/>
      <path d="M7 5c1.1 0 2.1.5 2.8 1.2L11.2 4.7C10.1 3.6 8.6 3 7 3s-3.1.6-4.2 1.7L4.2 6.2C4.9 5.5 5.9 5 7 5z" fill="var(--muted)"/>
      <circle cx="7" cy="8.5" r="1.5" fill="var(--muted)"/>
    </svg>
  );
}

export default function PhoneShell({ children }) {
  const now = new Date();
  const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div style={styles.shell}>
      <div style={styles.statusBar}>
        <span>{time}</span>
        <div style={styles.statusIcons}>
          <WifiIcon />
          <BatteryIcon />
        </div>
      </div>
      {children}
    </div>
  );
}
