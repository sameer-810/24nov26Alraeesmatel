// Thin champagne-gold rule with a diamond in the middle.
export default function LuxeDivider({ className = '', width = 'w-40' }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${width} ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
      <span className="h-2 w-2 rotate-45 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
