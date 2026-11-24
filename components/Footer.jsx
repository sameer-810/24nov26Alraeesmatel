import Image from 'next/image';
import Link from 'next/link';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { products } from '@/data/products';
import { about, company, navLinks, phoneHref } from '@/data/site';

const FOOTER_PRODUCTS = products.slice(0, 8);

function Column({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">{title}</h2>
      <span aria-hidden="true" className="mt-3 block h-0.5 w-8 bg-brand-red" />
      <div className="mt-5">{children}</div>
    </div>
  );
}

const linkClass = 'text-sm text-brand-steel transition-colors hover:text-white';

export default function Footer() {
  return (
    <footer className="bg-brushed-dark relative overflow-hidden text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-brand-blue via-brand-steel to-brand-red" />

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Link href="/" aria-label={`${company.name} home`} className="inline-block rounded-xl bg-white px-3 py-2">
            <Image src={company.logo} alt={company.name} width={872} height={169} className="h-9 w-auto" />
          </Link>
          <p className="text-metal mt-5 font-display text-lg font-bold uppercase tracking-wide">{company.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-steel">
            {about[0].split(', located')[0]}.
          </p>
          <a
            href={company.brochure}
            download
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-display text-xs font-semibold transition-colors hover:border-white hover:bg-white hover:text-brand-deep"
          >
            <Download aria-hidden="true" className="h-4 w-4" /> Download brochure (PDF)
          </a>
        </div>

        <Column title="Company">
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Products">
          <ul className="space-y-2.5">
            {FOOTER_PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className={linkClass}>
                  {product.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#products" className="text-sm font-semibold text-white hover:text-brand-red">
                All {products.length} products &rarr;
              </Link>
            </li>
          </ul>
        </Column>

        <Column title="Get in touch">
          <ul className="space-y-4 text-sm text-brand-steel">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {company.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span className="flex flex-col gap-1">
                {company.phones.map((phone) => (
                  <a key={phone} href={phoneHref(phone)} className="hover:text-white">
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span className="flex min-w-0 flex-col gap-1">
                {company.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="truncate hover:text-white">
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
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>Stainless steel fabrication &middot; Ras Al Khor, Dubai &middot; {company.website}</p>
        </div>
      </div>
    </footer>
  );
}
