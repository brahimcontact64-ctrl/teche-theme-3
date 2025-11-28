import { useLanguage } from '../contexts/LanguageContext';
import { PremiumCard } from './PremiumCard';
import { products, Product } from '../data/products';

interface ProductsProps {
  onProductClick?: (product: Product) => void;
}

export function Products({ onProductClick }: ProductsProps) {
  const { t } = useLanguage();

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A3A3A] mb-4">
            {t.products.title}
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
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
