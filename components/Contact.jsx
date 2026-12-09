import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { company, phoneHref } from '@/data/site';
import { getT } from '@/lib/i18n-server';
import ContactForm from './ContactForm';
import SectionHeading from './ui/SectionHeading';

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="border-metal-dark flex gap-4 rounded-2xl p-5 shadow-deep transition-shadow duration-500 hover:shadow-glow">
      <span className="icon-gold h-11 w-11 shrink-0">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <div className="min-w-0 text-sm">
        <p className="font-display font-semibold tracking-wide text-white">{title}</p>
        <div className="mt-1 space-y-0.5 text-brand-steel">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const t = getT();
  return (
    <section id="contact" className="bg-brushed-dark relative overflow-hidden py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute -end-32 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          tone="dark"
          eyebrow={t('Contact')}
          title={t("Let's build your kitchen")}
          highlight={t('your kitchen')}
          intro={t('Send us your drawings, photos or measurements and we will come back with a design and a quotation. Or visit the workshop in Ras Al Khor.')}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col gap-4">
            <InfoCard icon={MapPin} title={t('Factory')}>
              <p>{t(company.address)}</p>
            </InfoCard>
            <InfoCard icon={Phone} title={t('Phone')}>
              {company.phones.map((phone) => (
                <p key={phone}>
                  <a href={phoneHref(phone)} dir="ltr" className="hover:text-gold-light">
                    {phone}
                  </a>
                </p>
              ))}
            </InfoCard>
            <InfoCard icon={Mail} title={t('Email')}>
              {company.emails.map((email) => (
                <p key={email} className="truncate">
                  <a href={`mailto:${email}`} className="hover:text-gold-light">
                    {email}
                  </a>
                </p>
              ))}
            </InfoCard>

            <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-gold/40 shadow-deep">
              <iframe
                title={t('Map showing {name} in Ras Al Khor, Dubai', { name: company.name })}
                src={company.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 start-3 inline-flex items-center gap-2 rounded-full bg-gold-sheen px-4 py-2 font-display text-xs font-semibold text-navy shadow-lg transition-shadow hover:shadow-glow"
              >
                <Navigation aria-hidden="true" className="h-3.5 w-3.5" /> {t('Get directions')}
              </a>
            </div>
          </div>

          <div className="relative rounded-3xl bg-white p-6 text-navy shadow-deep ring-1 ring-gold/50 sm:p-10">
            <span aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
