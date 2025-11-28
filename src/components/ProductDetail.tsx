import { useState } from 'react';
import { Product } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import { BlueButton } from './BlueButton';
import { SpecsBox } from './SpecsBox';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  const { language, t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const name = language === 'fr' ? product.name_fr : product.name_ar;
  const description = language === 'fr' ? product.description_fr : product.description_ar;
  const images = [product.image_url, ...product.images];
  const hasDiscount = product.original_price_dzd && product.original_price_dzd > product.price_dzd;
  const discountPercent = hasDiscount
    ? Math.round(((product.original_price_dzd! - product.price_dzd) / product.original_price_dzd!) * 100)
    : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl md:rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl my-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 md:w-6 md:h-6 text-[#3A3A3A]" />
        </button>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 p-4 md:p-8">
          <div className="space-y-6">
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden border border-[#C9C9C9]/30">
              {hasDiscount && (
                <div className="absolute top-4 left-4 z-10 bg-[#1E90FF] text-white px-4 py-2 rounded-full font-medium">
                  -{discountPercent}%
                </div>
              )}

              <img
                src={images[currentImageIndex]}
                alt={name}
                className="w-full h-full object-contain p-4 md:p-8"
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-[#3A3A3A]" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-[#3A3A3A]" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                      idx === currentImageIndex
                        ? 'border-[#1E90FF] scale-110'
                        : 'border-[#C9C9C9]/30 hover:border-[#1E90FF]/50'
                    }`}
                  >
                    <img src={img} alt={`${name} ${idx + 1}`} className="w-full h-full object-contain p-2" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#3A3A3A] mb-4">
                {name}
              </h1>

              <div className="space-y-2 mb-6">
                {hasDiscount && (
                  <div className="text-lg md:text-xl text-[#C9C9C9] line-through">
                    {product.original_price_dzd!.toLocaleString()} {t.common.dzd}
                  </div>
                )}
                <div className="text-3xl md:text-4xl font-bold text-[#1E90FF]">
                  {product.price_dzd.toLocaleString()} {t.common.dzd}
                </div>
              </div>

              {product.in_stock ? (
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
                  {t.products.inStock}
                </div>
              ) : (
                <div className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full font-medium">
                  {t.products.outOfStock}
                </div>
              )}
            </div>

            <div className="border-t border-[#C9C9C9]/30 pt-6">
              <h3 className="text-lg md:text-xl font-bold text-[#3A3A3A] mb-4">
                {t.productDetail.description}
              </h3>
              <p className="text-sm md:text-base text-[#3A3A3A] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="border-t border-[#C9C9C9]/30 pt-6">
              <h3 className="text-lg md:text-xl font-bold text-[#3A3A3A] mb-4">
                {t.productDetail.specs}
              </h3>
              <SpecsBox specs={product.specs} />
            </div>

            <div className="border-t border-[#C9C9C9]/30 pt-6">
              <BlueButton
                className="w-full"
                disabled={!product.in_stock}
                onClick={() => {
                  window.open('https://wa.me/213XXXXXXXXX', '_blank');
                }}
              >
                {t.productDetail.addToCart}
              </BlueButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
