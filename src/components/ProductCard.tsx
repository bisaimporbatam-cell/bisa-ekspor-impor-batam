import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  productKey: string;
  image: string;
  index: number;
}

const ProductCard = ({ productKey, image, index }: ProductCardProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-corporate border border-border hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={image}
          alt={t(`products.${productKey}.name`)}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <h3 className="font-serif font-bold text-xl text-foreground mb-3">
          {t(`products.${productKey}.name`)}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {t(`products.${productKey}.desc`)}
        </p>

        <div className="space-y-2 mb-6">
          <div className="flex items-start gap-2">
            <span className="text-xs font-medium text-primary bg-secondary px-2 py-1 rounded">Types</span>
            <span className="text-sm text-muted-foreground">{t(`products.${productKey}.types`)}</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-xs font-medium text-export bg-export/10 px-2 py-1 rounded">Market</span>
            <span className="text-sm text-muted-foreground">{t(`products.${productKey}.market`)}</span>
          </div>
        </div>

        <Button
          asChild
          variant="outline"
          className="w-full group/btn border-export text-export hover:bg-export hover:text-export-foreground"
        >
          <Link to="/contact" className="flex items-center justify-center">
            {t('products.inquiry')}
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
