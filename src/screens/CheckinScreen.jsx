import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ScrollArea, PageHeader, Card, CTAButton } from '../components/UI';
import { moodOptions, energyLabels, focusLabels } from '../data/initialData';

function MoodGrid({ selected, onSelect }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 8,
      marginBottom: 20,
    }}>
      {moodOptions.map((mood, i) => {
        const active = selected === i;
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: active ? 'var(--rose-50)' : 'var(--surface)',
              border: `1.5px solid ${active ? 'var(--rose-100)' : 'var(--border)'}`,
              borderRadius: 'var(--r-lg)',
              padding: '12px 4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              transform: active ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            <span style={{ fontSize: 24 }}>{mood.emoji}</span>
            <span style={{
              fontSize: 10,
              fontWeight: 700,
              color: active ? 'var(--rose-600)' : 'var(--muted)',
            }}>
              {mood.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SliderCard({ label, icon, value, onChange, labels }) {
  const idx = Math.min(labels.length - 1, Math.floor(value / (100 / labels.length)));
  return (
    <Card style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
        {icon} {label}
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--rose-400)' }}
      />
      <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'right', marginTop: 4 }}>
        {value}% — {labels[idx]}
      </div>
    </Card>
  );
}

export default function CheckinScreen() {
  const { checkin, saveCheckin, checkinDoneToday, setActiveTab } = useApp();
  const [local, setLocal] = useState({ ...checkin });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveCheckin(local);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setActiveTab('home');
    }, 1300);
  };

  return (
    <ScrollArea>
      <PageHeader
        title="Check-in"
        titleEm="emocional"
        subtitle="Como você está se sentindo agora?"
      />

      {/* XP hint when not done today */}
      {!checkinDoneToday && (
        <div style={{
          margin: '8px 20px 0',
          background: 'var(--amber-50)',
          borderRadius: 'var(--r-lg)',
          padding: '10px 14px',
          fontSize: 12,
          color: 'var(--amber-600)',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span style={{ fontSize: 16 }}>🌟</span>
          Faça o check-in de hoje e ganhe <strong>+10 XP</strong>!
        </div>
      )}

      <div style={{ padding: '16px 20px 0' }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', marginBottom: 10 }}>
          Selecione seu estado emocional
        </p>

        <MoodGrid
          selected={local.mood}
          onSelect={mood => setLocal(prev => ({ ...prev, mood }))}
        />

        <SliderCard
          label="Nível de energia"
          icon="⚡"
          value={local.energy}
          onChange={v => setLocal(prev => ({ ...prev, energy: v }))}
          labels={energyLabels}
        />

        <SliderCard
          label="Foco mental"
          icon="🧠"
          value={local.focus}
          onChange={v => setLocal(prev => ({ ...prev, focus: v }))}
          labels={focusLabels}
        />

        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>
            📝 Anotação livre (opcional)
          </div>
          <textarea
            value={local.note}
            onChange={e => setLocal(prev => ({ ...prev, note: e.target.value }))}
            placeholder="Como está sendo o seu dia? Algo positivo aconteceu? Alguma coisa pesando?"
            rows={4}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 14,
              color: 'var(--text)',
              resize: 'none',
              lineHeight: 1.6,
            }}
          />
        </Card>

        <CTAButton
          onClick={handleSave}
          color={saved ? 'var(--sage-600)' : 'var(--rose-600)'}
        >
          {saved ? '✓ Check-in salvo! +10 XP' : 'Salvar check-in ✓'}
        </CTAButton>

        <div style={{ height: 24 }} />
      </div>
    </ScrollArea>
  );
}
