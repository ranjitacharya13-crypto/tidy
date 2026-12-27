import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { BrandMark } from '../components/Navbar';
import { Button } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <Link to="/" className="inline-block">
        <BrandMark />
      </Link>
      <p className="mt-8 font-display text-7xl font-semibold tracking-tight text-brand-700">404</p>
      <h1 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 max-w-sm text-sm text-ink-900/55">
        The link may be broken, or the page may have moved. Head back home or browse the service
        catalogue.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link to="/">
          <Button variant="primary">
            <Home className="h-4 w-4" /> Back home
          </Button>
        </Link>
        <Link to="/services">
          <Button variant="secondary">
            <Compass className="h-4 w-4" /> Browse services
          </Button>
        </Link>
      </div>
    </div>
  );
}
