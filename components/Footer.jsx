import Image from 'next/image';
import Link from 'next/link';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { products } from '@/data/products';
import { about, company, navLinks, phoneHref } from '@/data/site';
import { getT } from '@/lib/i18n-server';

const FOOTER_PRODUCTS = products.slice(0, 8);

function Column({ title, children }) {
  return (
    <div>
      <h2 className="text-gold font-display text-sm font-semibold uppercase tracking-[0.25em]">{title}</h2>
      <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gradient-to-r from-gold to-transparent rtl:bg-gradient-to-l" />
      <div className="mt-5">{children}</div>
    </div>
  );
}

const linkClass = 'text-sm text-brand-steel transition-colors hover:text-gold-light';

export default function Footer() {
  const t = getT();
  return (
    <footer className="relative overflow-hidden bg-brand-dark text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Link href="/" aria-label={t('{name} home', { name: company.name })} className="inline-block rounded-xl bg-white px-3 py-2 ring-1 ring-gold/60">
            <Image src={company.logo} alt={company.name} width={872} height={169} className="h-9 w-auto" />
          </Link>
          <p className="text-gold animate-shimmer mt-5 font-luxe text-xl font-bold uppercase tracking-wider">{t(company.tagline)}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-steel">
            {t(`${about[0].split(', located')[0]}.`)}
          </p>
          <a
            href={company.brochure}
            download
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 font-display text-xs font-semibold text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-navy"
          >
            <Download aria-hidden="true" className="h-4 w-4" /> {t('Download brochure (PDF)')}
          </a>
        </div>

        <Column title={t('Company')}>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title={t('Products')}>
          <ul className="space-y-2.5">
            {FOOTER_PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className={linkClass}>
                  {t(product.name)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#products" className="text-sm font-semibold text-gold-light hover:text-gold-pale">
                {t('All {count} products →', { count: products.length })}
              </Link>
            </li>
          </ul>
        </Column>

        <Column title={t('Get in touch')}>
          <ul className="space-y-4 text-sm text-brand-steel">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">
                {t(company.address)}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span className="flex flex-col gap-1">
                {company.phones.map((phone) => (
                  <a key={phone} href={phoneHref(phone)} className="hover:text-gold-light">
                    <span dir="ltr">{phone}</span>
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span className="flex min-w-0 flex-col gap-1">
                {company.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="truncate hover:text-gold-light">
                    {email}
                  </a>
                ))}
              </span>
            </li>
          </ul>
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-steel sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. {t('All rights reserved.')}
          </p>
          <p>
            {t('Stainless steel fabrication')} &middot; {t('Ras Al Khor, Dubai')} &middot; {company.website}
          </p>
        </div>
      </div>
    </footer>
  );
}
