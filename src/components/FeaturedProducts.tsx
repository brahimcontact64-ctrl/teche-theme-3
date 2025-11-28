import { useLanguage } from '../contexts/LanguageContext';
import { PremiumCard } from './PremiumCard';
import { Star } from 'lucide-react';
import { products, Product } from '../data/products';

interface FeaturedProductsProps {
  onProductClick?: (product: Product) => void;
}

export function FeaturedProducts({ onProductClick }: FeaturedProductsProps) {
  const { t } = useLanguage();
  const featuredProducts = products.filter(p => p.is_featured).slice(0, 4);

  if (featuredProducts.length === 0) return null;

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#1E90FF]/10 text-[#1E90FF] px-4 py-2 rounded-full mb-6">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-medium">{t.featured.subtitle}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A3A3A] mb-4">
            {t.featured.title}
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product) => (
            <PremiumCard
              key={product.id}
              product={product}
              onClick={() => onProductClick?.(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
