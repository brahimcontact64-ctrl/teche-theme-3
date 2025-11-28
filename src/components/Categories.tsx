import { useLanguage } from '../contexts/LanguageContext';
import { categories, Category } from '../data/products';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export function Categories() {
  const { language, t } = useLanguage();

  const getIcon = (iconName: string) => {
    const Icon = (Icons as Record<string, LucideIcon>)[iconName] || Icons.Package;
    return Icon;
  };

  return (
    <section id="categories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3A3A3A] mb-4">
            {t.categories.title}
          </h2>
          <div className="w-24 h-1 bg-[#1E90FF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category) => {
            const Icon = getIcon(category.icon);
            const name = language === 'fr' ? category.name_fr : category.name_ar;

            return (
              <button
                key={category.id}
                onClick={() => {
                  const element = document.getElementById('products');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 md:p-8 border-2 border-[#C9C9C9]/30 hover:border-[#1E90FF] transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
              >
                <div className="bg-white rounded-full w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 md:mb-4 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#1E90FF]" />
                </div>
                <h3 className="font-semibold text-sm md:text-base text-[#3A3A3A] group-hover:text-[#1E90FF] transition-colors">
                  {name}
                </h3>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
