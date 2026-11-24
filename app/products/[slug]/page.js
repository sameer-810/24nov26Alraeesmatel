import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check, ChevronRight, MessageCircle, Phone, Send } from 'lucide-react';
import ProductGallery from '@/components/ProductGallery';
import { getProductBySlug, products } from '@/data/products';
import { company, phoneHref, whatsappHref } from '@/data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  const title = `${product.name} - Custom Stainless Steel, Dubai`;
  const description = `${product.description} Fabricated to order by ${company.name} in Ras Al Khor, Dubai.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: 'website',
      locale: 'en_AE',
      siteName: company.name,
      title,
      description,
      url: `/products/${product.slug}`,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: { card: 'summary', title, description, images: [product.image] },
  };
}

const POINTS = [
  'Fabricated to your measurements and drawings',
  'Food-grade SS 304 stainless steel',
  'Delivered and installed by our own team',
];

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = [
    ...products.filter((item) => item.category === product.category && item.slug !== product.slug),
    ...products.filter((item) => item.category !== product.category),
  ].slice(0, 4);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      category: product.category,
      image: product.gallery.map((src) => `${company.url}${src}`),
      brand: { '@type': 'Brand', name: company.shortName },
      manufacturer: { '@type': 'Organization', name: company.name, url: company.url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: company.url },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${company.url}/#products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: `${company.url}/products/${product.slug}` },
      ],
    },
  ];

  return (
    <>
      <section className="bg-brushed-dark pb-14 pt-32 text-white sm:pt-36">
        <div className="container-page">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-steel">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/#products" className="hover:text-white">
                  Products
                </Link>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </li>
              <li aria-current="page" className="text-white">
                {product.name}
              </li>
            </ol>
          </nav>
          <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">
            {product.category}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            <span className="text-metal">{product.name}</span>
          </h1>
        </div>
      </section>

      <section className="bg-brushed py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="border-metal rounded-3xl p-4 shadow-deep sm:p-6">
            <ProductGallery product={product} priority />
          </div>

          <div className="flex flex-col">
            <p className="text-lg leading-relaxed text-neutral-700">{product.description}</p>
            <ul className="mt-8 space-y-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-neutral-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-deep text-white">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="border-metal mt-10 rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgba(11,61,145,0.55)]">
              <p className="font-display text-lg font-semibold text-brand-deep">Interested in {product.name}?</p>
              <p className="mt-1 text-sm text-neutral-600">
                Send your sizes or drawings and we will reply with a design and a quotation.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/?product=${product.slug}#contact`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
                >
                  <Send aria-hidden="true" className="h-4 w-4" /> Request a Quote
                </Link>
                <a
                  href={whatsappHref(`Hello AL RAEES, I would like a quotation for: ${product.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 font-display text-sm font-semibold text-brand-deep transition-colors hover:border-emerald-500 hover:text-emerald-700"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={phoneHref(company.phones[1])}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 font-display text-sm font-semibold text-brand-deep transition-colors hover:border-brand-deep"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" /> {company.phones[1]}
                </a>
              </div>
            </div>

            <Link
              href="/#products"
              className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-blue hover:text-brand-deep"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All products
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="related-title">
        <div className="container-page">
          <h2 id="related-title" className="text-2xl font-bold text-brand-deep sm:text-3xl">
            Related products
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/products/${item.slug}`}
                  className="border-metal group flex h-full flex-col overflow-hidden rounded-3xl shadow-[0_18px_40px_-24px_rgba(11,61,145,0.55)] transition-shadow hover:shadow-glow"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                      className="object-contain p-5 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="border-t border-neutral-200 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-red">{item.category}</p>
                    <h3 className="mt-1 font-display font-semibold text-brand-deep">{item.name}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
