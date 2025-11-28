import { Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import { BlueButton } from './BlueButton';

interface PremiumCardProps {
  product: Product;
  onClick?: () => void;
}

export function PremiumCard({ product, onClick }: PremiumCardProps) {
  const { language, t } = useLanguage();

  const name = language === 'fr' ? product.name_fr : product.name_ar;
  const hasDiscount = product.original_price_dzd && product.original_price_dzd > product.price_dzd;
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price_dzd! - product.price_dzd) / product.original_price_dzd!) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-[#C9C9C9]/30 hover:border-[#1E90FF]/50 transition-all duration-500 overflow-hidden hover:shadow-2xl">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-white p-4 md:p-8">
        {hasDiscount && (
          <div className="absolute top-4 left-4 z-10 bg-[#1E90FF] text-white px-3 py-1 rounded-full text-sm font-medium">
            -{discountPercent}%
          </div>
        )}
        {!product.in_stock && (
          <div className="absolute top-4 right-4 z-10 bg-[#3A3A3A] text-white px-3 py-1 rounded-full text-sm font-medium">
            {t.products.outOfStock}
          </div>
        )}
        <img
          src={product.image_url}
          alt={name}
          className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      <div className="p-4 md:p-6 space-y-3 md:space-y-4">
        <h3 className="text-base md:text-lg font-semibold text-[#3A3A3A] line-clamp-2 min-h-[3rem] md:min-h-[3.5rem]">
          {name}
        </h3>

        <div className="space-y-1 md:space-y-2">
          {hasDiscount && (
            <div className="text-xs md:text-sm text-[#C9C9C9] line-through">
              {product.original_price_dzd!.toLocaleString()} {t.common.dzd}
            </div>
          )}
          <div className="text-xl md:text-2xl font-bold text-[#1E90FF]">
            {product.price_dzd.toLocaleString()} {t.common.dzd}
          </div>
        </div>

        {product.in_stock && (
          <div className="text-sm text-green-600 font-medium">
            {t.products.inStock}
          </div>
        )}

        <BlueButton
          onClick={onClick}
          className="w-full"
          disabled={!product.in_stock}
        >
          {t.products.viewDetails}
        </BlueButton>
      </div>
    </div>
  );
}
