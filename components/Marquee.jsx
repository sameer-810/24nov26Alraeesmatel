import { marqueeItems } from '@/data/content';

function Row({ hidden = false }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 font-luxe text-2xl font-bold uppercase tracking-[0.12em] sm:px-10 sm:text-4xl">
            <span className="text-metal">{item}</span>
          </span>
          <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-gold shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
        </li>
      ))}
    </ul>
  );
}

// Infinite scrolling band of the sectors served. Pauses on hover.
export default function Marquee() {
  return (
    <section aria-label="Industries we serve" className="relative overflow-hidden border-y border-gold/25 bg-navy-midnight py-6 sm:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-navy-midnight to-transparent sm:w-32" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-navy-midnight to-transparent sm:w-32" />
      <div className="group flex w-max">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
