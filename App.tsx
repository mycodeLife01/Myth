import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignInPage from './pages/SignInPage';
import RegisterPage from './pages/RegisterPage';
import WorkspacePage from './pages/WorkspacePage';
import ChatPage from './pages/ChatPage';

const App: React.FC = () => {

  // Handle Dark Mode System Preference
  useEffect(() => {
    const handleSystemTheme = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Set initial
    if (darkModeMediaQuery.matches) {
      document.documentElement.classList.add('dark');
    }

    // Add listener
    darkModeMediaQuery.addEventListener('change', handleSystemTheme);

    return () => {
      darkModeMediaQuery.removeEventListener('change', handleSystemTheme);
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/chat/:mythId" element={<ChatPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;