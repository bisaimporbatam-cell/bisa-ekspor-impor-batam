import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, FileCheck, AlertCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';

const Legal = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <PageHeader title={t('legal.title')} subtitle={t('legal.subtitle')} />

      <section className="section-padding bg-background">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              {t('legal.description')}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Export Operations */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-export/10 flex items-center justify-center mb-6">
                  <FileCheck className="w-7 h-7 text-export" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground mb-4">
                  {t('legal.export.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('legal.export.desc')}
                </p>
                <div className="p-4 rounded-xl bg-export/5 border border-export/20">
                  <p className="text-sm font-semibold text-export mb-1">KBLI Classification</p>
                  <p className="text-2xl font-serif font-bold text-foreground">46319</p>
                  <p className="text-sm text-muted-foreground">Wholesale Trade of Agricultural Food & Beverage Products</p>
                </div>
              </motion.div>

              {/* Import Operations */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-import/10 flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-import" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground mb-4">
                  {t('legal.import.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('legal.import.desc')}
                </p>
                <div className="p-4 rounded-xl bg-import/5 border border-import/20">
                  <p className="text-sm font-semibold text-import mb-1">Business Scope</p>
                  <p className="text-lg font-serif font-bold text-foreground">Trading & Distribution</p>
                  <p className="text-sm text-muted-foreground">B2B Import Services with Full Compliance</p>
                </div>
              </motion.div>
            </div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-secondary border border-border"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-foreground mb-4">
                    {t('legal.disclaimer')}
                  </h3>
                  <p className="text-muted-foreground">
                    {t('legal.disclaimerText')}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Compliance Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 flex flex-wrap justify-center gap-4"
            >
              {['NIB Registered', 'KBLI Compliant', 'Batam FTZ', 'Indonesian Law'].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
