import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { Layout } from './components/Layout/Layout';
import { LoginForm } from './components/Auth/LoginForm';
import { Home } from './pages/Home';
import { Flashcards } from './pages/Flashcards';
import { QA } from './pages/QA';
import { Planner } from './pages/Planner';
import { Rewards } from './pages/Rewards';
import { Settings } from './pages/Settings';

function App() {
  const { isAuthenticated, checkTodayTask, setHasTodayTask } = useAuthStore();

  useEffect(() => {
    // Check if user has today's task on app load
    if (isAuthenticated) {
      const hasTask = checkTodayTask();
      setHasTodayTask(hasTask);
    }
  }, [isAuthenticated, checkTodayTask, setHasTodayTask]);

  if (!isAuthenticated) {
    return (
      <>
        <LoginForm />
        <Toaster position="top-center" />
      </>
    );
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/qa" element={<QA />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
      <Toaster position="top-center" />
    </Router>
  );
}

export default App;