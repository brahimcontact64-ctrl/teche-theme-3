import { Menu, X, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-[#C9C9C9]/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 md:space-x-3">
            <ShoppingBag className="w-6 h-6 md:w-8 md:h-8 text-[#1E90FF]" />
            <span className="text-lg md:text-2xl font-bold text-[#3A3A3A]">
              Hizou <span className="text-[#1E90FF]">ElectroPlus</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-[#3A3A3A] hover:text-[#1E90FF] transition-colors font-medium">
              {t.nav.home}
            </a>
            <a href="#categories" className="text-[#3A3A3A] hover:text-[#1E90FF] transition-colors font-medium">
              {t.nav.categories}
            </a>
            <a href="#products" className="text-[#3A3A3A] hover:text-[#1E90FF] transition-colors font-medium">
              {t.nav.products}
            </a>
            <a href="#contact" className="text-[#3A3A3A] hover:text-[#1E90FF] transition-colors font-medium">
              {t.nav.contact}
            </a>
            <button
              onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
              className="px-4 py-2 rounded-lg border-2 border-[#C9C9C9] text-[#3A3A3A] hover:border-[#1E90FF] hover:text-[#1E90FF] transition-all font-medium"
            >
              {t.common.language}
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#3A3A3A] hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t border-[#C9C9C9]/20">
            <a
              href="#home"
              className="block px-4 py-2 text-[#3A3A3A] hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.home}
            </a>
            <a
              href="#categories"
              className="block px-4 py-2 text-[#3A3A3A] hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.categories}
            </a>
            <a
              href="#products"
              className="block px-4 py-2 text-[#3A3A3A] hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.products}
            </a>
            <a
              href="#contact"
              className="block px-4 py-2 text-[#3A3A3A] hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {t.nav.contact}
            </a>
            <button
              onClick={() => {
                setLanguage(language === 'fr' ? 'ar' : 'fr');
                setIsMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-[#3A3A3A] hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              {t.common.language}
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
