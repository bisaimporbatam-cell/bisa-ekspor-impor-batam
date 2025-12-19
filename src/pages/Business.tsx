import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Package, Ship, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';

const Business = () => {
  const { t } = useTranslation();

  const exportFeatures = t('business.exportFeatures', { returnObjects: true }) as string[];
  const importFeatures = t('business.importFeatures', { returnObjects: true }) as string[];

  return (
    <Layout>
      <PageHeader title={t('business.title')} subtitle={t('business.subtitle')} />

      {/* Export Division */}
      <section className="section-padding bg-background">
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-export/10 mb-6">
                <Package className="w-5 h-5 text-export" />
                <span className="text-export font-medium">Export Division</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t('business.exportTitle')}
              </h2>
              
              <p className="text-muted-foreground text-lg mb-8">
                {t('business.exportDesc')}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {exportFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-export flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-export/5 border border-export/20 mb-6">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-export">KBLI 46319 Compliant</span> — 
                  Authorized wholesale trading of agricultural food and beverage products
                </p>
              </div>

              <Button asChild className="bg-export hover:bg-export/90 text-export-foreground">
                <Link to="/products" className="flex items-center gap-2">
                  View Export Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl gradient-export p-8 flex items-center justify-center">
                <div className="text-center">
                  <Package className="w-24 h-24 text-export-foreground/80 mx-auto mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-export-foreground mb-2">
                    Agricultural Products
                  </h3>
                  <p className="text-export-foreground/80">
                    Coconut • Coffee • Sugar • Spices • Vanilla • Cinnamon
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Import Division */}
      <section className="section-padding bg-secondary">
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-square rounded-2xl bg-import p-8 flex items-center justify-center">
                <div className="text-center">
                  <Ship className="w-24 h-24 text-import-foreground/80 mx-auto mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-import-foreground mb-2">
                    Global Sourcing
                  </h3>
                  <p className="text-import-foreground/80">
                    B2B Trading • Distribution • Logistics • Compliance
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-import/10 mb-6">
                <Ship className="w-5 h-5 text-import" />
                <span className="text-import font-medium">Import Division</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t('business.importTitle')}
              </h2>
              
              <p className="text-muted-foreground text-lg mb-8">
                {t('business.importDesc')}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {importFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-import flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-import/5 border border-import/20 mb-6">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-import">Trading & Distribution</span> — 
                  Professional import services with full regulatory compliance
                </p>
              </div>

              <Button asChild variant="outline" className="border-import text-import hover:bg-import hover:text-import-foreground">
                <Link to="/contact" className="flex items-center gap-2">
                  Contact Import Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Business;
