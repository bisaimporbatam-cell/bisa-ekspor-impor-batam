import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="container-corporate section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.svg" 
                alt="BISA EKSPOR BATAM Logo" 
                className="w-12 h-12"
              />
              <div>
                <p className="font-serif font-bold text-xl">BISA EKSPOR IMPOR BATAM</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:+628983461641" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Phone className="w-5 h-5" />
                +62 898-3461-641
              </a>
              <a href="mailto:bisaeksporbatam@gmail.com" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
                {t('footer.export')}: bisaeksporbatam@gmail.com
              </a>
              <a href="mailto:bisaimporbatam@gmail.com" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
                {t('footer.import')}: bisaimporbatam@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/business" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.business')}</Link></li>
              <li><Link to="/products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.products')}</Link></li>
              <li><Link to="/why-choose-us" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.why')}</Link></li>
              <li><Link to="/legal" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.legal')}</Link></li>
              <li><Link to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">{t('contact.info.address')}</h4>
            <div className="flex items-start gap-3 text-primary-foreground/80">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <p>
                Komplek Ruko, Jl. Tiban Mas Indah No.12B Blok A1<br />
                Tiban Indah, Kecamatan Sekupang<br />
                Kota Batam, Kepulauan Riau 29424<br />
                Indonesia
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} BISA EKSPOR IMPOR BATAM. {t('footer.rights')}
          </p>
          <p className="text-primary-foreground/60 text-sm">
            KBLI 46319 Licensed Trading Company
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
