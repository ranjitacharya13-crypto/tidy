import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CalendarCheck, Home, LayoutGrid, User as UserIcon } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LocationModal } from './LocationModal';
import { useAuth } from '../context/AuthContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const mobileLinks = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: LayoutGrid, end: false },
  { to: '/bookings', label: 'Bookings', icon: CalendarCheck, end: false },
  { to: '/account', label: 'Account', icon: UserIcon, end: false },
];

export function Layout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pb-24 pt-2 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <LocationModal />

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/60 bg-white/75 pb-[env(safe-area-inset-bottom)] backdrop-blur-2xl lg:hidden">
        <div className="grid grid-cols-4">
          {mobileLinks.map(({ to, label, icon: Icon, end }) => {
            if (to === '/bookings' && !user) {
              return (
                <Link
                  key={to}
                  to="/login"
                  className="flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold text-ink-900/50"
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </Link>
              );
            }
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold transition ${
                    isActive ? 'text-brand-700' : 'text-ink-900/50'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
