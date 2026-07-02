// LUXE THREADS — Categories Data

export const categories = [
  {
    id: 'cat-men',
    name: 'Men',
    slug: 'men',
    image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80',
    description: 'Refined essentials for the modern man',
    subcategories: [
      { id: 'sub-shirts', name: 'Shirts', slug: 'shirts', count: 24 },
      { id: 'sub-tshirts', name: 'T-Shirts & Polos', slug: 'tshirts', count: 36 },
      { id: 'sub-trousers-m', name: 'Trousers', slug: 'trousers', count: 18 },
      { id: 'sub-jeans-m', name: 'Jeans', slug: 'jeans', count: 15 },
      { id: 'sub-jackets-m', name: 'Jackets & Coats', slug: 'jackets', count: 12 },
      { id: 'sub-knitwear-m', name: 'Knitwear', slug: 'knitwear', count: 10 },
      { id: 'sub-suits', name: 'Suits', slug: 'suits', count: 8 },
    ],
  },
  {
    id: 'cat-women',
    name: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80',
    description: 'Elegant designs for every occasion',
    subcategories: [
      { id: 'sub-dresses', name: 'Dresses', slug: 'dresses', count: 28 },
      { id: 'sub-tops', name: 'Tops & Blouses', slug: 'tops', count: 32 },
      { id: 'sub-trousers-w', name: 'Trousers', slug: 'trousers', count: 20 },
      { id: 'sub-skirts', name: 'Skirts', slug: 'skirts', count: 14 },
      { id: 'sub-jackets-w', name: 'Jackets & Blazers', slug: 'jackets', count: 16 },
      { id: 'sub-knitwear-w', name: 'Knitwear', slug: 'knitwear', count: 12 },
      { id: 'sub-ethnic', name: 'Ethnic Wear', slug: 'ethnic', count: 22 },
      { id: 'sub-denim', name: 'Denim', slug: 'denim', count: 10 },
    ],
  },
  {
    id: 'cat-accessories',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
    description: 'Finishing touches that complete every look',
    subcategories: [
      { id: 'sub-bags', name: 'Bags', slug: 'bags', count: 18 },
      { id: 'sub-jewelry', name: 'Jewelry', slug: 'jewelry', count: 24 },
      { id: 'sub-scarves', name: 'Scarves', slug: 'scarves', count: 10 },
      { id: 'sub-belts', name: 'Belts', slug: 'belts', count: 12 },
      { id: 'sub-sunglasses', name: 'Sunglasses', slug: 'sunglasses', count: 8 },
    ],
  },
  {
    id: 'cat-new',
    name: 'New Arrivals',
    slug: 'new-arrivals',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
    description: 'The latest additions to our collection',
    subcategories: [],
  },
];

export function getCategoryBySlug(slug) {
  return categories.find(c => c.slug === slug);
}

export function getAllSubcategories() {
  return categories.flatMap(c => c.subcategories);
}
