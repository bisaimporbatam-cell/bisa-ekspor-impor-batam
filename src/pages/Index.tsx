import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Ship, Package, CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';

const Index = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Package,
      title: t('business.exportTitle'),
      desc: t('business.exportDesc'),
      color: 'export',
      link: '/products',
    },
    {
      icon: Ship,
      title: t('business.importTitle'),
      desc: t('business.importDesc'),
      color: 'import',
      link: '/business',
    },
  ];

  const features = [
    { icon: Globe, text: 'Global Market Access' },
    { icon: CheckCircle, text: 'KBLI 46319 Compliant' },
    { icon: Ship, text: 'Batam Free Trade Zone' },
  ];

  return (
    <Layout>
      <HeroSection />

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('business.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('business.subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative p-8 rounded-2xl border border-border bg-card hover:shadow-xl transition-all duration-300 group overflow-hidden`}
              >
                <div className={`absolute top-0 left-0 w-full h-1 ${service.color === 'export' ? 'bg-export' : 'bg-import'}`} />
                
                <div className="w-16 h-16 rounded-2xl mb-6 overflow-hidden">
                  <img 
                    src={service.color === 'export' 
                      ? 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=200&h=200&fit=crop' 
                      : 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=200&h=200&fit=crop'
                    }
                    alt={service.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>

                <h3 className="font-serif font-bold text-2xl text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.desc}
                </p>

                <Button
                  asChild
                  variant="outline"
                  className={`group/btn ${service.color === 'export' ? 'border-export text-export hover:bg-export hover:text-export-foreground' : 'border-import text-import hover:bg-import hover:text-import-foreground'}`}
                >
                  <Link to={service.link} className="flex items-center gap-2">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="py-12 gradient-export">
        <div className="container-corporate">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 text-export-foreground"
              >
                <span className="text-2xl">{index === 0 ? '🌍' : index === 1 ? '✅' : '🚢'}</span>
                <span className="font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start Trading?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Connect with Indonesia's trusted agricultural export and global import trading partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow-accent"
              >
                <Link to="/contact" className="flex items-center gap-2">
                  {t('nav.contact')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/products">{t('nav.products')}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
