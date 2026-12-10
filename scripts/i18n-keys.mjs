// Lists every English string the site translates and reports any missing from data/i18n/ar.js.
// Run: node scripts/i18n-keys.mjs   (exits 1 when a translation is missing)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as content from '../data/content.js';
import { categories, products } from '../data/products.js';
import { about, company, industries, machines, navLinks } from '../data/site.js';
import ar from '../data/i18n/ar.js';

const keys = new Set();
const add = (value) => value && keys.add(value);

// Literal t('...') calls in the source.
const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(jsx?|mjs)$/.test(name) ? [path] : [];
  });
const CALL = /\bt\(\s*(['"])((?:\\.|(?!\1).)*)\1/g;
for (const file of [...files('app'), ...files('components')]) {
  for (const [, , text] of readFileSync(file, 'utf8').matchAll(CALL)) add(text.replace(/\\(['"])/g, '$1'));
}

// Messages produced in shared code and shown through t(): validation and API replies.
const QUOTED = /'((?:\\'|[^'])+)'/g;
for (const file of ['lib/enquiry.js', 'app/api/contact/route.js']) {
  const source = readFileSync(file, 'utf8');
  for (const line of source.split('\n')) {
    if (/errors\.\w+ =|reply\(|OK_MESSAGE =/.test(line)) for (const [, text] of line.matchAll(QUOTED)) add(text.replace(/\\'/g, "'"));
  }
}
['Invalid request.', 'Rate limit reached.', 'The request body must be JSON.', 'Email delivery failed.'].forEach((k) => keys.delete(k));
add('We could not reach the server. Please call or WhatsApp us.');

// Data passed to t() by variable.
add(content.heroEyebrow);
content.heroBadges.forEach((b) => add(b.label));
content.marqueeItems.forEach(add);
content.stats.forEach((s) => add(s.label));
[...content.processSteps, ...content.whyUs].forEach((s) => (add(s.title), add(s.text)));
content.galleryItems.forEach((g) => add(g.title));
content.testimonials.forEach((x) => (add(x.quote), add(x.author), add(x.place)));
content.faqs.forEach((f) => (add(f.q), add(f.a)));
add(about[0]);
add(about[3]);
add(`${about[0].split(', located')[0]}.`);
industries.forEach(add);
machines.forEach((m) => add(m.name));
navLinks.forEach((l) => add(l.label));
add(company.address);
add(company.tagline);
categories.forEach(add);
products.forEach((p) => (add(p.name), add(p.description)));
['Perfection', 'To', 'Durability', 'Complete kitchen project', 'Stainless steel kitchen counter with sink, cooking range and exhaust hood', 'Previous testimonial', 'Next testimonial', 'Your name', 'Company', 'Phone / WhatsApp', 'Email', 'Product', 'Project details'].forEach(add);
['Fabricated to your measurements and drawings', 'Food-grade SS 304 stainless steel', 'Delivered and installed by our own team'].forEach(add);
add(`${company.name} | Stainless Steel Kitchen Equipment, Dubai`);
add(
  'AL RAEES Metal Utensils Manufacturing LLC is a Dubai based stainless steel and metal fabrication company: commercial kitchen equipment, exhaust hoods, chillers, wall cladding, hand railing and ducting work. Industrial Area No.1, Ras Al Khor, Dubai.',
);

const missing = [...keys].filter((key) => !ar[key]);
const unused = Object.keys(ar).filter((key) => !keys.has(key));
console.log(`${keys.size} strings, ${missing.length} missing, ${unused.length} unused`);
missing.forEach((key) => console.log('MISSING:', JSON.stringify(key)));
unused.forEach((key) => console.log('UNUSED: ', JSON.stringify(key)));
process.exit(missing.length ? 1 : 0);
