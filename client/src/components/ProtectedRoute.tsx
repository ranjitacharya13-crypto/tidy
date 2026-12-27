import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Spinner } from './ui';

export function ProtectedRoute({ admin = false }: { admin?: boolean }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="container-page py-20">
        <Spinner label="Checking your session" />
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (admin && user.role !== 'admin') {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-ink-900/10 bg-white p-8 text-center shadow-card">
          <h1 className="font-display text-2xl font-semibold">Admins only</h1>
          <p className="mt-2 text-sm text-ink-900/60">
            This dashboard is restricted to accounts with the admin role. Sign in with the demo
            admin account to explore it.
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
