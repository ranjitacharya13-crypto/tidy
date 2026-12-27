import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalUrl } from '../lib/seo';

const GA4_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 is only loaded when a measurement ID is explicitly configured. */
export function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!GA4_ID || typeof document === 'undefined') return;
    if (!document.querySelector(`script[data-ga4="${GA4_ID}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
      script.setAttribute('data-ga4', GA4_ID);
      document.head.appendChild(script);
      window.dataLayer = window.dataLayer || [];
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID, { send_page_view: false });
    }
  }, []);

  useEffect(() => {
    if (GA4_ID && window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_location: canonicalUrl(pathname),
      });
    }
  }, [pathname]);

  return null;
}

/** Fire a conversion event when GA4 is configured. No-op otherwise. */
export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (GA4_ID && window.gtag) {
    window.gtag('event', eventName, params);
  }
}
