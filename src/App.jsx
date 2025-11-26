import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthProvider';
import { AuthScreen } from './components/auth/AuthScreen';
import { DailyInspiration } from './components/inspiration/DailyInspiration';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { HomePage } from './pages/HomePage';
import { HabitsPage } from './pages/HabitsPage';
import { PlannerPage } from './pages/PlannerPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CoachPage } from './pages/CoachPage';
import { SettingsPage } from './pages/SettingsPage';
import { useAuth } from './hooks/useAuth';

const AppContent = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [showInspiration, setShowInspiration] = useState(true);

  useEffect(() => {
    //Check if user has already seen inspiration today
    //const lastInspiration = localStorage.getItem('habitflow_last_inspiration');
    //const today = new Date().toDateString();
    //if (lastInspiration === today) {
      setShowInspiration(true);
    
  }, []);

  const handleContinueFromInspiration = () => {
    const today = new Date().toDateString();
    localStorage.setItem('habitflow_last_inspiration', today);
    setShowInspiration(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading HabitFlow...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  if (showInspiration) {
    return <DailyInspiration onContinue={handleContinueFromInspiration} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAddHabit={() => setShowAddHabit(true)} />
      <div className="flex">
        <Navigation />
        <main className="flex-1 pb-20 lg:pb-0">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/habits" element={<HabitsPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/coach" element={<CoachPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
      <Navigation isMobile />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
