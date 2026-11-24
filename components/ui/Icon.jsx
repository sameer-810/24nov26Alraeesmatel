import {
  Award,
  Clock,
  Coins,
  Factory,
  Headset,
  MapPin,
  PencilRuler,
  PenTool,
  Ruler,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const ICONS = { Award, Clock, Coins, Factory, Headset, MapPin, PencilRuler, PenTool, Ruler, ShieldCheck, Wrench };

// Renders a Lucide icon by the name used in data/content.js.
export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.75 }) {
  const Component = ICONS[name];
  if (!Component) throw new Error(`Unknown icon "${name}". Add it to components/ui/Icon.jsx.`);
  return <Component aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
