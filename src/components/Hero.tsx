import { BlueButton } from './BlueButton';
import { useLanguage } from '../contexts/LanguageContext';
import { Sparkles } from 'lucide-react';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-[#1E90FF]/10 text-[#1E90FF] px-3 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
              <span className="font-medium">Premium Collection</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#3A3A3A] leading-tight">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#C9C9C9] max-w-xl mx-auto lg:mx-0">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <BlueButton onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                {t.hero.cta}
              </BlueButton>
              <BlueButton
                variant="secondary"
                onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t.nav.categories}
              </BlueButton>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E90FF]/20 to-transparent rounded-3xl blur-3xl"></div>
            <div className="relative grid grid-cols-2 gap-3 md:gap-6">
              <div className="space-y-3 md:space-y-6">
                <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-6 shadow-xl hover:shadow-2xl transition-shadow duration-500 transform hover:-translate-y-2 transition-transform">
                  <img
                    src="https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Premium smartphone"
                    className="w-full h-32 md:h-48 object-contain"
                  />
                </div>
                <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-6 shadow-xl hover:shadow-2xl transition-shadow duration-500 transform hover:-translate-y-2 transition-transform">
                  <img
                    src="https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Premium smartwatch"
                    className="w-full h-32 md:h-48 object-contain"
                  />
                </div>
              </div>
              <div className="space-y-3 md:space-y-6 pt-6 md:pt-12">
                <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-6 shadow-xl hover:shadow-2xl transition-shadow duration-500 transform hover:-translate-y-2 transition-transform">
                  <img
                    src="https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400"
                    alt="Premium laptop"
                    className="w-full h-32 md:h-48 object-contain"
                  />
                </div>
                <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-6 shadow-xl hover:shadow-2xl transition-shadow duration-500 transform hover:-translate-y-2 transition-transform">
                  <img
                    src="https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Premium audio"
                    className="w-full h-32 md:h-48 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9C9C9]/50 to-transparent"></div>
    </section>
  );
}
