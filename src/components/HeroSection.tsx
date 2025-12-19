import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Ship, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-export blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="container-corporate relative z-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="text-primary-foreground/90 text-sm font-medium">
                {t('hero.location')}
              </span>
            </motion.div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              {t('hero.title')}
            </h1>

            <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-xl">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-export hover:bg-export/90 text-export-foreground shadow-lg shadow-export/30 transition-all duration-300 hover:shadow-xl hover:shadow-export/40"
              >
                <Link to="/products" className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  {t('hero.exportCta')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/40"
              >
                <Link to="/business" className="flex items-center gap-2">
                  <Ship className="w-5 h-5" />
                  {t('hero.importCta')}
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats & Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
              >
                <div className="w-12 h-12 rounded-xl bg-export/20 flex items-center justify-center mb-4 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1550828520-4cb496926fc9?w=100&h=100&fit=crop" 
                    alt="Coconut Export Product" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-primary-foreground font-serif font-bold text-3xl mb-2">6+</h3>
                <p className="text-primary-foreground/70 text-sm">Product Categories</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=100&h=100&fit=crop" 
                    alt="Import Products" 
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-primary-foreground font-serif font-bold text-3xl mb-2">2</h3>
                <p className="text-primary-foreground/70 text-sm">Business Divisions</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="col-span-2 bg-gradient-to-r from-export/20 to-accent/20 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20"
              >
                <div className="flex items-center gap-4">
                  <img 
                    src="/logo.svg" 
                    alt="BISA EKSPOR BATAM Logo" 
                    className="w-16 h-16"
                  />
                  <div>
                    <h3 className="text-primary-foreground font-serif font-bold text-xl">KBLI 46319</h3>
                    <p className="text-primary-foreground/70 text-sm">Licensed Agricultural Trading</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
