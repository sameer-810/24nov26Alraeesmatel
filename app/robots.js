import { company } from '@/data/site';

// Preview deployments (VERCEL_ENV=preview) are kept out of search results.
export default function robots() {
  if (process.env.VERCEL_ENV === 'preview') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${company.url}/sitemap.xml`,
    host: company.url,
  };
}
