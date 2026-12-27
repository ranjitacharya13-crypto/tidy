import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation as useCity } from '../context/LocationContext';
import { initials } from '../lib/format';
import { TidyLogo } from './TidyLogo';
import { Button } from './ui';

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/locations', label: 'Locations' },
  { to: '/about', label: 'About' },
  { to: '/bookings', label: 'My bookings' },
];

export function BrandMark({ className = '' }: { className?: string }) {
  return <TidyLogo className={className} imgClassName="max-h-10 sm:max-h-12" />;
}

export function Navbar() {
  const { user, logout } = useAuth();
  const { city, openPicker } = useCity();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuOpen]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/services?q=${encodeURIComponent(trimmed)}` : '/services');
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="container-page">
        <div className="flex h-[4.25rem] items-center gap-2 rounded-[1.5rem] border border-white/70 bg-white/60 px-3 shadow-[0_10px_40px_-20px_rgba(8,23,19,0.35)] backdrop-blur-2xl sm:gap-3 sm:px-4">
          <Link to="/" aria-label="Tidy home" className="shrink-0">
            <TidyLogo imgClassName="h-10 w-auto max-w-[160px] sm:h-11 sm:max-w-[175px] lg:h-12" />
          </Link>

          <button
            onClick={openPicker}
            className="hidden items-center gap-1.5 rounded-full border border-ink-900/10 bg-white/70 px-3 py-2 text-xs font-semibold text-ink-800 transition hover:border-brand-300 hover:bg-white sm:inline-flex"
            aria-label="Change city"
          >
            <MapPin className="h-3.5 w-3.5 text-coral" />
            {city.name}
            <ChevronDown className="h-3.5 w-3.5 opacity-50" />
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/services'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-ink-900 text-cream shadow-sm'
                      : 'text-ink-900/70 hover:bg-white/80 hover:text-ink-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <form onSubmit={submitSearch} className="ml-auto hidden w-full max-w-xs md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for a service"
                aria-label="Search services"
                className="h-10 w-full rounded-full border border-ink-900/10 bg-white/75 pl-10 pr-4 text-sm placeholder:text-ink-900/40 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          </form>

          <div className="ml-auto flex items-center gap-1.5 md:ml-0">
            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((open) => !open)}
                  className="flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/80 py-1 pl-1 pr-2.5 transition hover:border-brand-300 hover:bg-white"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Account menu"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {initials(user.name)}
                  </span>
                  <span className="hidden max-w-[90px] truncate text-xs font-semibold sm:block">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-lift backdrop-blur-2xl"
                  >
                    <div className="px-3 py-2">
                      <p className="truncate text-sm font-semibold">{user.name}</p>
                      <p className="truncate text-xs text-ink-900/50">{user.email}</p>
                    </div>
                    <MenuLink to="/bookings" icon={<CalendarCheck className="h-4 w-4" />}>
                      My bookings
                    </MenuLink>
                    <MenuLink to="/account" icon={<UserIcon className="h-4 w-4" />}>
                      Account & addresses
                    </MenuLink>
                    {user.role === 'admin' && (
                      <MenuLink to="/admin" icon={<LayoutDashboard className="h-4 w-4" />}>
                        Admin dashboard
                      </MenuLink>
                    )}
                    <div className="my-1 h-px bg-ink-900/10" />
                    <button
                      onClick={() => {
                        logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                    Sign in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Get started
                  </Button>
                </Link>
              </>
            )}

            <button
              onClick={() => setMobileOpen((open) => !open)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-ink-900/10 bg-white/80 lg:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="container-page mt-2 lg:hidden">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-3 shadow-card backdrop-blur-2xl">
            <form onSubmit={submitSearch} className="mb-3 md:hidden">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search services"
                  aria-label="Search services"
                  className="h-10 w-full rounded-full border border-ink-900/10 bg-white/90 pl-10 pr-4 text-sm"
                />
              </div>
            </form>
            <div className="grid gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-900/80 hover:bg-ink-900/5"
                >
                  {link.label}
                </Link>
              ))}
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-900/80 hover:bg-ink-900/5"
                >
                  <ShieldCheck className="h-4 w-4" /> Admin dashboard
                </Link>
              )}
              <button
                onClick={openPicker}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-ink-900/80 hover:bg-ink-900/5"
              >
                <MapPin className="h-4 w-4 text-coral" /> Change city ({city.name})
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function MenuLink({
  to,
  icon,
  children,
}: {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      role="menuitem"
      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink-900/80 transition hover:bg-ink-900/5"
    >
      {icon}
      {children}
    </Link>
  );
}
