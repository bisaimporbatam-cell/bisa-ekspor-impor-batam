import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Globe, Shield, Users, Award, CheckCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';

const WhyChooseUs = () => {
  const { t } = useTranslation();

  const reasons = [
    {
      icon: MapPin,
      title: t('why.location.title'),
      desc: t('why.location.desc'),
      color: 'export',
    },
    {
      icon: Globe,
      title: t('why.expertise.title'),
      desc: t('why.expertise.desc'),
      color: 'primary',
    },
    {
      icon: Shield,
      title: t('why.compliance.title'),
      desc: t('why.compliance.desc'),
      color: 'accent',
    },
    {
      icon: Users,
      title: t('why.network.title'),
      desc: t('why.network.desc'),
      color: 'import',
    },
    {
      icon: Award,
      title: t('why.management.title'),
      desc: t('why.management.desc'),
      color: 'export',
    },
    {
      icon: CheckCircle,
      title: t('why.quality.title'),
      desc: t('why.quality.desc'),
      color: 'primary',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'export':
        return 'bg-export/10 text-export';
      case 'accent':
        return 'bg-accent/10 text-accent';
      case 'import':
        return 'bg-import/10 text-import';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <Layout>
      <PageHeader title={t('why.title')} subtitle={t('why.subtitle')} />

      <section className="section-padding bg-background">
        <div className="container-corporate">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl ${getColorClasses(reason.color)} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <reason.icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-4">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground">
                  {reason.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Batam Advantage */}
      <section className="section-padding gradient-navy">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              The Batam Advantage
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Strategically located in Indonesia's premier Free Trade Zone, Batam offers unparalleled advantages for international trade operations, including streamlined customs procedures, tax incentives, and direct access to major shipping routes.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              {['Tax Benefits', 'Strategic Location', 'Modern Infrastructure'].map((advantage, index) => (
                <motion.div
                  key={advantage}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20"
                >
                  <CheckCircle className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="text-primary-foreground font-medium">{advantage}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyChooseUs;
