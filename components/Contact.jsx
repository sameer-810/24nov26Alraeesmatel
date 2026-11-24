import { Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { company, phoneHref } from '@/data/site';
import ContactForm from './ContactForm';
import SectionHeading from './ui/SectionHeading';

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="border-metal flex gap-4 rounded-2xl p-5 shadow-[0_12px_30px_-20px_rgba(11,61,145,0.6)]">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-deep text-white">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <div className="min-w-0 text-sm">
        <p className="font-display font-semibold text-brand-deep">{title}</p>
        <div className="mt-1 space-y-0.5 text-neutral-600">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-brushed relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build your kitchen"
          intro="Send us your drawings, photos or measurements and we will come back with a design and a quotation. Or visit the workshop in Ras Al Khor."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col gap-4">
            <InfoCard icon={MapPin} title="Factory">
              <p>{company.address}</p>
            </InfoCard>
            <InfoCard icon={Phone} title="Phone">
              {company.phones.map((phone) => (
                <p key={phone}>
                  <a href={phoneHref(phone)} className="hover:text-brand-red">
                    {phone}
                  </a>
                </p>
              ))}
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              {company.emails.map((email) => (
                <p key={email} className="truncate">
                  <a href={`mailto:${email}`} className="hover:text-brand-red">
                    {email}
                  </a>
                </p>
              ))}
            </InfoCard>

            <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-2xl border-4 border-white shadow-deep">
              <iframe
                title={`Map showing ${company.name} in Ras Al Khor, Dubai`}
                src={company.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2 font-display text-xs font-semibold text-white shadow-lg transition-colors hover:bg-brand-red"
              >
                <Navigation aria-hidden="true" className="h-3.5 w-3.5" /> Get directions
              </a>
            </div>
          </div>

          <div className="border-metal relative rounded-3xl p-6 shadow-deep sm:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
