import { products } from "@/lib/data";
import { ProductCard } from "@/components/shared/product-card";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop Our Dates',
  description: 'Explore our collection of premium, farm-direct dates from Madinah, including Ajwa, Safawi, Sukkary, and Medjool varieties.',
};

export default function ShopPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-secondary">Our Date Collection</h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover the rich flavors and superior quality of our handpicked dates, direct from our farm in Madinah.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
