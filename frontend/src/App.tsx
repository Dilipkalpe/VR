import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import VirtualTourPage from './pages/VirtualTourPage';
import VirtualStagingPage from './pages/VirtualStagingPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import FavoritesPage from './pages/FavoritesPage';
import AdminDashboard from './pages/AdminDashboard';
import ChatBot from './components/ai/ChatBot';
import { useAuthStore } from './store/authStore';

export default function App() {
  const loadProfile = useAuthStore((s) => s.loadProfile);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="properties" element={<PropertiesPage />} />
          <Route path="properties/:id" element={<PropertyDetailPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
        <Route path="properties/:id/tour" element={<VirtualTourPage />} />
        <Route path="properties/:id/staging" element={<VirtualStagingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Routes>
      <ChatBot />
    </>
  );
}
