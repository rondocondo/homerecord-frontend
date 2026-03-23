import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import HomePage       from './pages/HomePage';
import SearchPage     from './pages/SearchPage';
import ReportPage     from './pages/ReportPage';
import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import PortalPage     from './pages/PortalPage';
import AdminPage      from './pages/AdminPage';
import CheckoutPage   from './pages/CheckoutPage';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',color:'var(--mid)'}}>Loading…</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/"                element={<HomePage />} />
      <Route path="/search"          element={<SearchPage />} />
      <Route path="/report/:id"      element={<ReportPage />} />
      <Route path="/checkout/:id"    element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
      <Route path="/login"           element={<LoginPage />} />
      <Route path="/register"        element={<RegisterPage />} />
      <Route path="/portal"          element={<PrivateRoute><PortalPage /></PrivateRoute>} />
      <Route path="/admin"           element={<AdminRoute><AdminPage /></AdminRoute>} />
      <Route path="*"                element={<Navigate to="/" replace />} />
    </Routes>
  );
}
