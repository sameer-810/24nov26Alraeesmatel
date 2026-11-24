import { products } from '@/data/products';
import { company } from '@/data/site';

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: company.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...products.map((product) => ({
      url: `${company.url}/products/${product.slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
