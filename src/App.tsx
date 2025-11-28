import { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Products } from './components/Products';
import { Footer } from './components/Footer';
import { ProductDetail } from './components/ProductDetail';
import { Product } from './data/products';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <Categories />
        <FeaturedProducts onProductClick={setSelectedProduct} />
        <Products onProductClick={setSelectedProduct} />
        <Footer />

        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
