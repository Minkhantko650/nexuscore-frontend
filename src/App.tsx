import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FAQPage } from './pages/FAQPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { GamesPage } from './pages/GamesPage';
import { CommunityPage } from './pages/CommunityPage';
import { ForumCategoryPage } from './pages/ForumCategoryPage';
import { ForumThreadPage } from './pages/ForumThreadPage';
import { GameSupportPage } from './pages/GameSupportPage';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PrivateRoute><FAQPage /></PrivateRoute>} />
        <Route path="/games" element={<PrivateRoute><GamesPage /></PrivateRoute>} />
        <Route path="/community" element={<PrivateRoute><CommunityPage /></PrivateRoute>} />
        <Route path="/community/forum/:category" element={<PrivateRoute><ForumCategoryPage /></PrivateRoute>} />
        <Route path="/community/forum/thread/:id" element={<PrivateRoute><ForumThreadPage /></PrivateRoute>} />
        <Route path="/games/:gameName/support" element={<PrivateRoute><GameSupportPage /></PrivateRoute>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}