import React from 'react';
import { useApp } from '../context/AppContext';
import { HabitCard, SectionTitle, ScrollArea, PageHeader, ProgressBar } from '../components/UI';

function XPCard({ xp, user }) {
  return (
    <div style={{
      margin: '12px 20px',
      background: 'var(--lav-50)',
      borderRadius: 'var(--r-xl)',
      padding: '18px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{
          width: 52,
          height: 52,
          borderRadius: '50%',
          background: 'var(--lav-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
        }}>
          🌸
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--lav-800)' }}>
            {user}
          </div>
          <div style={{ fontSize: 12, color: 'var(--lav-600)', marginTop: 2 }}>
            Nível {xp.level} · {xp.title}
          </div>
        </div>
        <div style={{
          marginLeft: 'auto',
          background: 'var(--lav-100)',
          borderRadius: 'var(--r-md)',
          padding: '6px 10px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--lav-800)' }}>{xp.level}</div>
          <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--lav-600)' }}>NÍV.</div>
        </div>
      </div>
      <ProgressBar
        value={(xp.current / xp.max) * 100}
        color="rgba(83,74,183,0.15)"
        fillColor="var(--lav-400)"
        height={10}
      />
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 6,
        fontSize: 11,
        color: 'var(--lav-600)',
        fontWeight: 600,
      }}>
        <span>{xp.current} XP</span>
        <span>Nível {xp.level + 1} → {xp.max} XP</span>
      </div>
    </div>
  );
}

function StreakCard({ streak }) {
  return (
    <div style={{ padding: '0 20px', marginBottom: 4 }}>
      <div style={{
        background: 'var(--amber-50)',
        borderRadius: 'var(--r-xl)',
        padding: '16px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}>
        <div style={{
          fontFamily: 'var(--ff-serif)',
          fontSize: 38,
          fontWeight: 600,
          color: 'var(--amber-600)',
          lineHeight: 1,
        }}>
          {streak.current}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--amber-600)' }}>
            🔥 Dias seguidos!
          </div>
          <div style={{ fontSize: 12, color: 'var(--amber-400)', marginTop: 2 }}>
            Seu recorde é {streak.best} dias
          </div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 28 }}>🏅</div>
      </div>
    </div>
  );
}

function WeekCalendar({ weekDays }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: '0 20px',
      marginBottom: 4,
    }}>
      {weekDays.map((day, i) => (
        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
          <div style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontWeight: 800,
            background: day.today
              ? 'var(--rose-600)'
              : day.done
              ? 'var(--sage-400)'
              : 'var(--border)',
            color: day.today || day.done ? 'white' : 'var(--muted)',
            transition: 'all 0.2s',
          }}>
            {day.label.charAt(0)}
          </div>
          <span style={{ fontSize: 9, color: 'var(--muted)', fontWeight: 700 }}>
            {day.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function BadgesGrid({ badges }) {
  return (
    <div style={{
      padding: '0 20px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 10,
    }}>
      {badges.map(badge => (
        <div
          key={badge.id}
          style={{
            background: badge.unlocked ? 'var(--surface)' : 'var(--border-soft)',
            border: `1px solid ${badge.unlocked ? 'var(--border)' : 'transparent'}`,
            borderRadius: 'var(--r-lg)',
            padding: '14px 10px',
            textAlign: 'center',
            opacity: badge.unlocked ? 1 : 0.5,
            transition: 'opacity 0.2s',
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 7 }}>{badge.icon}</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>{badge.name}</div>
          <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3 }}>{badge.desc}</div>
          {!badge.unlocked && (
            <div style={{
              fontSize: 9,
              fontWeight: 700,
              color: 'var(--muted)',
              marginTop: 5,
              background: 'var(--border)',
              borderRadius: 'var(--r-full)',
              padding: '2px 6px',
              display: 'inline-block',
            }}>
              🔒 Bloqueado
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AchievementsScreen() {
  const { xp, streak, weekDays, badges, habits, toggleHabit } = useApp();

  return (
    <ScrollArea>
      <PageHeader
        title="Suas"
        titleEm="conquistas"
        subtitle="Continue assim, você está indo bem!"
      />

      <XPCard xp={xp} user="Ana Silva" />

      <SectionTitle>Sequência atual</SectionTitle>
      <StreakCard streak={streak} />

      <SectionTitle>Esta semana</SectionTitle>
      <WeekCalendar weekDays={weekDays} />

      <SectionTitle>Micro-hábitos</SectionTitle>
      <div style={{
        padding: '0 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        marginBottom: 4,
      }}>
        {habits.map(habit => (
          <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />
        ))}
      </div>

      <SectionTitle>Conquistas</SectionTitle>
      <BadgesGrid badges={badges} />

      <div style={{ height: 24 }} />
    </ScrollArea>
  );
}
