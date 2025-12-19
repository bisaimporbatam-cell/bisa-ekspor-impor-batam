import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { contactAPI } from '@/lib/api';

const Contact = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await contactAPI.submit(formData);
      toast({
        title: "Message Sent!",
        description: "Thank you for your inquiry. We will respond within 24 hours.",
      });
      setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const whatsappLink = `https://wa.me/628983461641?text=${encodeURIComponent('Hello, I am interested in your trading services.')}`;

  return (
    <Layout>
      <PageHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <section className="section-padding bg-background">
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.name')}
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-card"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.email')}
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-card"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.company')}
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="bg-card"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t('contact.form.subject')}
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-card"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.message')}
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="bg-card"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Sending...' : t('contact.form.send')}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* WhatsApp CTA */}
              <div className="p-8 rounded-2xl gradient-export">
                <h3 className="font-serif font-bold text-2xl text-export-foreground mb-4">
                  Quick Response
                </h3>
                <p className="text-export-foreground/80 mb-6">
                  Get instant support through WhatsApp for faster communication.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-export-foreground text-export hover:bg-export-foreground/90"
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" />
                    {t('contact.whatsapp')}
                  </a>
                </Button>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('contact.info.phone')}</h4>
                    <a href="tel:+628983461641" className="text-muted-foreground hover:text-primary transition-colors">
                      +62 898-3461-641
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-xl bg-export/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-export" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('contact.info.exportEmail')}</h4>
                    <a href="mailto:bisaeksporbatam@gmail.com" className="text-muted-foreground hover:text-export transition-colors">
                      bisaeksporbatam@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-xl bg-import/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-import" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('contact.info.importEmail')}</h4>
                    <a href="mailto:bisaimporbatam@gmail.com" className="text-muted-foreground hover:text-import transition-colors">
                      bisaimporbatam@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{t('contact.info.address')}</h4>
                    <p className="text-muted-foreground text-sm">
                      Komplek Ruko, Jl. Tiban Mas Indah No.12B Blok A1<br />
                      Tiban Indah, Kecamatan Sekupang<br />
                      Kota Batam, Kepulauan Riau 29424<br />
                      Indonesia
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <div className="rounded-2xl overflow-hidden border border-border h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.0456097654!2d103.9456789!3d1.0456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMDInNDQuNCJOIDEwM8KwNTYnNDQuNCJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
