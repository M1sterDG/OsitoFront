import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useEffect } from 'react';

export function BusinessRoute() {
  const { user } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (user && user.plan !== 'BUSINESS') {
      showToast('warning', 'Esta función requiere el plan Business');
    }
  }, [user, showToast]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.plan !== 'BUSINESS') return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
