import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Target, Eye, Users } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';

const About = () => {
  const { t } = useTranslation();

  const team = [
    {
      name: 'Mr. Aldo',
      role: t('about.ceo'),
      desc: t('about.ceoDesc'),
    },
    {
      name: 'Mr. Arif',
      role: t('about.viceCeo'),
      desc: t('about.viceCeoDesc'),
    },
  ];

  return (
    <Layout>
      <PageHeader title={t('about.title')} subtitle={t('about.subtitle')} />

      {/* About Content */}
      <section className="section-padding bg-background">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              {t('about.description')}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-full h-48 rounded-xl overflow-hidden mb-6">
                  <img 
                    src="/products/coffee.webp" 
                    alt="Kopi Indonesia Ekspor" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground mb-4">
                  {t('about.vision')}
                </h3>
                <p className="text-muted-foreground">
                  {t('about.visionText')}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-full h-48 rounded-xl overflow-hidden mb-6">
                  <img 
                    src="/products/nutmeg.jpg" 
                    alt="Pala Indonesia Ekspor" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground mb-4">
                  {t('about.mission')}
                </h3>
                <p className="text-muted-foreground">
                  {t('about.missionText')}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Management Team */}
      <section className="section-padding bg-secondary">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">Management Team</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Leadership
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-card rounded-2xl p-8 border border-border text-center"
              >
                <div className="w-48 h-64 rounded-2xl mx-auto mb-6 overflow-hidden shadow-lg bg-gradient-to-br from-export/10 to-accent/10">
                  <img 
                    src={index === 0 ? "/ekspor/team/mr-aldo.jpeg" : "/team/Mr.ARIF.jpeg"} 
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = index === 0 
                        ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces'
                        : 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=faces';
                    }}
                  />
                </div>
                <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-export font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-corporate">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide our business operations and partnerships
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Integrity', 'Quality', 'Compliance', 'Partnership'].map((value, index) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border text-center hover:border-export transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-export/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-export font-serif font-bold text-xl">{index + 1}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground">{value}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
