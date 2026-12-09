import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getT } from '@/lib/i18n-server';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  const t = getT();
  return (
    <section className="bg-brushed-dark flex min-h-[80svh] items-center pb-20 pt-32 text-white">
      <div className="container-page text-center">
        <p className="text-gold animate-shimmer font-luxe text-8xl font-bold sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{t('This page could not be found')}</h1>
        <p className="mx-auto mt-3 max-w-md text-brand-steel">
          {t('The link may be old or mistyped. Our products and contact details are on the home page.')}
        </p>
        <Link
          href="/"
          className="btn-gold mt-8"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" /> {t('Back to home')}
        </Link>
      </div>
    </section>
  );
}
