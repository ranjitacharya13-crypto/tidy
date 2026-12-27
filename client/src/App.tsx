import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { SeoHead } from './components/SeoHead';
import { Analytics } from './components/Analytics';
import { Spinner } from './components/ui';
import { TidyLogoIntro } from './components/intro/TidyLogoIntro';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

// Code-split secondary and private routes to keep the initial homepage bundle lean.
const LandingPage = lazy(() => import('./pages/LandingPage').then((m) => ({ default: m.LandingPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const SeoServicePage = lazy(() =>
  import('./pages/SeoServicePage').then((m) => ({ default: m.SeoServicePage })),
);
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const LocationsPage = lazy(() =>
  import('./pages/LocationsPage').then((m) => ({ default: m.LocationsPage })),
);
const LocationPage = lazy(() => import('./pages/LocationPage').then((m) => ({ default: m.LocationPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })),
);
const BookingPage = lazy(() => import('./pages/BookingPage').then((m) => ({ default: m.BookingPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const BookingsPage = lazy(() => import('./pages/BookingsPage').then((m) => ({ default: m.BookingsPage })));
const BookingDetailPage = lazy(() =>
  import('./pages/BookingDetailPage').then((m) => ({ default: m.BookingDetailPage })),
);
const AccountPage = lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

export function App() {
  return (
    <>
      {/* Full-screen intro on every browser document load. Mounted at app root (outside Router)
          so it never remounts on internal route navigation. */}
      <TidyLogoIntro />
      <BrowserRouter>
        <SeoHead />
        <Analytics />
        <Suspense fallback={<div className="container-page"><Spinner label="Loading" /></div>}>
          <Routes>
            {/* Standalone informational landing page at root (no Bengaluru picker, no sign in, no get started, no tracking). */}
            <Route index element={<LandingPage />} />
            <Route path="landing" element={<Navigate to="/" replace />} />
            <Route element={<Layout />}>
              {/* Preserved original app home page under /app */}
              <Route path="app" element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<SeoServicePage />} />
              <Route path="category/:slug" element={<CategoryPage />} />
              <Route path="service/:slug" element={<ServiceDetailPage />} />
              <Route path="locations" element={<LocationsPage />} />
              <Route path="locations/:slug" element={<LocationPage />} />
              <Route path="blog" element={<BlogPage />} />
              <Route path="blog/:slug" element={<BlogPostPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="service/:slug/book" element={<BookingPage />} />
                <Route path="bookings" element={<BookingsPage />} />
                <Route path="bookings/:id" element={<BookingDetailPage />} />
                <Route path="account" element={<AccountPage />} />
              </Route>

              <Route element={<ProtectedRoute admin />}>
                <Route path="admin" element={<AdminPage />} />
              </Route>

              <Route path="home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}
