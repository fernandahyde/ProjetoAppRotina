import React from 'react';
import './index.css';
import { AppProvider, useApp } from './context/AppContext';
import PhoneShell from './components/PhoneShell';
import NavBar from './components/NavBar';
import HomeScreen from './screens/HomeScreen';
import CheckinScreen from './screens/CheckinScreen';
import TasksScreen from './screens/TasksScreen';
import AchievementsScreen from './screens/AchievementsScreen';

function AppContent() {
  const { activeTab } = useApp();

  const screens = {
    home: <HomeScreen />,
    checkin: <CheckinScreen />,
    tasks: <TasksScreen />,
    achievements: <AchievementsScreen />,
  };

  return (
    <PhoneShell>
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {screens[activeTab]}
      </div>
      <NavBar />
    </PhoneShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
