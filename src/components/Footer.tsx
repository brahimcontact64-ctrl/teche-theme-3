import { useLanguage } from '../contexts/LanguageContext';
import { Phone, MessageCircle, Facebook, Instagram, Youtube, Mail, CreditCard } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#3A3A3A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">
              Hizou <span className="text-[#1E90FF]">ElectroPlus</span>
            </h3>
            <p className="text-[#C9C9C9]">
              Premium electronics store in Algeria
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-semibold">{t.footer.contact}</h4>
            <div className="space-y-4">
              <a
                href="tel:+213XXXXXXXXX"
                className="flex items-center space-x-3 text-[#C9C9C9] hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5 text-[#1E90FF]" />
                <span>+213 XXX XXX XXX</span>
              </a>
              <a
                href="https://wa.me/213XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-[#C9C9C9] hover:text-white transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#1E90FF]" />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:contact@hizou-electroplus.dz"
                className="flex items-center space-x-3 text-[#C9C9C9] hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 text-[#1E90FF]" />
                <span>contact@hizou-electroplus.dz</span>
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-semibold">{t.footer.payment}</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-[#C9C9C9]">
                <CreditCard className="w-5 h-5 text-[#1E90FF]" />
                <span className="text-sm">{t.footer.paymentMethods}</span>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="text-lg font-semibold mb-4">{t.footer.followUs}</h4>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 rounded-full hover:bg-[#1E90FF] transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 rounded-full hover:bg-[#1E90FF] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 rounded-full hover:bg-[#1E90FF] transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-[#C9C9C9] text-sm">
          <p>© {currentYear} Hizou ElectroPlus DZ. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
