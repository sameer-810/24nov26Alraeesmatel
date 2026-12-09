'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { products } from '@/data/products';
import { company, phoneHref, whatsappHref } from '@/data/site';
import { emptyEnquiry, validateEnquiry } from '@/lib/enquiry';
import { useI18n } from './LanguageProvider';

export const PRODUCT_EVENT = 'enquiry:product';
const FULL_PROJECT = 'Complete kitchen project';

const inputClass = (invalid) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy shadow-sm transition-[border-color,box-shadow] duration-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
    invalid ? 'border-brand-red focus:ring-brand-red/30' : 'border-slate-300 focus:border-gold focus:ring-gold/30'
  }`;

function Field({ id, label, optional, error, children }) {
  const { t } = useI18n();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-sm font-medium tracking-wide text-navy">
        {t(label)}
        {optional && <span className="ms-1 font-normal text-neutral-400">{t('(optional)')}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-brand-red">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const { t } = useI18n();
  const [values, setValues] = useState(emptyEnquiry);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');
  const startedAt = useRef(Date.now());
  const honeypot = useRef(null);

  // Preselect a product from "/?product=<slug>#contact" links or the product dialog.
  useEffect(() => {
    const select = (slug) => {
      const product = products.find((item) => item.slug === slug);
      if (product) setValues((current) => ({ ...current, product: product.name }));
    };
    select(new URLSearchParams(window.location.search).get('product'));
    const onSelect = (event) => select(event.detail);
    window.addEventListener(PRODUCT_EVENT, onSelect);
    return () => window.removeEventListener(PRODUCT_EVENT, onSelect);
  }, []);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const fieldProps = (field) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `enquiry-${field}-error` : undefined,
    className: inputClass(errors[field]),
  });

  const onSubmit = async (event) => {
    event.preventDefault();
    const { errors: found } = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`enquiry-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot.current?.value || '', startedAt: startedAt.current }),
      });
      const result = await response.json();
      setServerMessage(result.message);
      setStatus(result.success ? 'sent' : 'error');
      if (result.success) setValues(emptyEnquiry);
    } catch {
      setServerMessage('We could not reach the server. Please call or WhatsApp us.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 aria-hidden="true" className="h-9 w-9" />
        </span>
        <h3 className="mt-5 font-luxe text-2xl font-bold text-navy">{t('Enquiry sent')}</h3>
        <p className="mt-2 max-w-sm text-neutral-600">{t(serverMessage)}</p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus('idle');
          }}
          className="mt-6 font-display text-sm font-semibold text-brand-blue hover:text-gold-deep"
        >
          {t('Send another enquiry')}
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <h3 className="font-luxe text-2xl font-bold tracking-wide text-navy">{t('Request a quotation')}</h3>
        <p className="mt-1 text-sm text-neutral-500">{t('Tell us what you need. Fields marked optional can be left empty.')}</p>
      </div>

      <Field id="enquiry-name" label="Your name" error={errors.name}>
        <input {...fieldProps('name')} type="text" autoComplete="name" placeholder={t('Full name')} />
      </Field>
      <Field id="enquiry-company" label="Company" optional error={errors.company}>
        <input {...fieldProps('company')} type="text" autoComplete="organization" placeholder={t('Restaurant, hotel, contractor...')} />
      </Field>
      <Field id="enquiry-phone" label="Phone / WhatsApp" error={errors.phone}>
        <input {...fieldProps('phone')} type="tel" dir="ltr" autoComplete="tel" inputMode="tel" placeholder="+971 5X XXX XXXX" />
      </Field>
      <Field id="enquiry-email" label="Email" optional error={errors.email}>
        <input {...fieldProps('email')} type="email" dir="ltr" autoComplete="email" placeholder="you@company.com" />
      </Field>
      <div className="sm:col-span-2">
        <Field id="enquiry-product" label="Product" optional error={errors.product}>
          <select {...fieldProps('product')}>
            <option value="">{t('Choose a product (optional)')}</option>
            <option value={FULL_PROJECT}>{t(FULL_PROJECT)}</option>
            {products.map((product) => (
              <option key={product.slug} value={product.name}>
                {t(product.name)}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="enquiry-message" label="Project details" error={errors.message}>
          <textarea
            {...fieldProps('message')}
            rows={5}
            placeholder={t('Sizes, quantities, site location and your target date')}
          />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input ref={honeypot} id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="rounded-xl border border-brand-red/30 bg-red-50 p-4 text-sm text-brand-dark sm:col-span-2"
          >
            <p className="font-medium text-brand-red">{t(serverMessage)}</p>
            <p className="mt-1 text-neutral-600">
              {t('Call')}{' '}
              <a href={phoneHref(company.phones[1])} dir="ltr" className="font-semibold text-brand-deep underline">
                {company.phones[1]}
              </a>{' '}
              {t('or')}{' '}
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-deep underline">
                {t('message us on WhatsApp')}
              </a>
              .
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-gold px-7 py-3.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="h-4 w-4" />
          )}
          {status === 'sending' ? t('Sending...') : t('Send enquiry')}
        </button>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 font-display text-sm font-semibold text-navy transition-colors hover:border-emerald-500 hover:text-emerald-700"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" /> {t('WhatsApp instead')}
        </a>
      </div>
    </form>
  );
}
