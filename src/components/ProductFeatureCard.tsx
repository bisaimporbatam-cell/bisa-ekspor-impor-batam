import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

import { ReactNode } from 'react';

interface ProductFeatureCardProps {
  type: 'export' | 'import';
  title: string;
  description: string | ReactNode;
  icon: ReactNode;
  image: string;
  index: number;
  className?: string;
}

const ProductFeatureCard = ({
  type = 'export',
  title,
  description,
  icon,
  image,
  index,
  className,
}: ProductFeatureCardProps) => {
  const isExport = type === 'export';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: index * 0.1 
      }}
      className={cn(
        'group relative overflow-hidden rounded-3xl p-8 flex flex-col',
        'transition-all duration-300 ease-in-out shadow-lg',
        'h-full min-h-[400px]',
        isExport 
          ? 'bg-gradient-to-br from-export/90 to-export/70' 
          : 'bg-gradient-to-br from-import/90 to-import/70',
        'hover:shadow-xl hover:ring-2 hover:ring-offset-2',
        isExport ? 'hover:ring-export/50' : 'hover:ring-import/50',
        className
      )}
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{
            maskImage: 'radial-gradient(black, rgba(0,0,0,0.2) 70%)',
            WebkitMaskImage: 'radial-gradient(black, rgba(0,0,0,0.2) 70%)',
          }}
          loading="lazy"
        />
        <div 
          className={cn(
            'absolute inset-0',
            isExport 
              ? 'bg-gradient-to-br from-export/80 to-export/30' 
              : 'bg-gradient-to-br from-import/80 to-import/30'
          )}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center p-4">
        {/* Icon Container */}
        <motion.div 
          className={cn(
            'w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mb-6',
            'transition-all duration-300 group-hover:scale-110',
            isExport 
              ? 'bg-export-foreground/10 text-export-foreground/90' 
              : 'bg-import-foreground/10 text-import-foreground/90'
          )}
          whileHover={{ rotate: 5, scale: 1.1 }}
        >
          {icon}
        </motion.div>

        {/* Title */}
        <motion.h3 
          className={cn(
            'font-serif text-2xl md:text-3xl font-bold mb-3',
            'bg-clip-text text-transparent bg-gradient-to-r',
            isExport 
              ? 'from-export-foreground to-export-foreground/80' 
              : 'from-import-foreground to-import-foreground/80',
            'drop-shadow-sm'
          )}
        >
          {title}
        </motion.h3>

        {/* Description */}
        <motion.div 
          className={cn(
            'text-base md:text-lg max-w-md mx-auto leading-relaxed',
            isExport ? 'text-export-foreground/90' : 'text-import-foreground/90',
            'font-medium'
          )}
        >
          {typeof description === 'string' ? (
            description.split('•').map((item, i, arr) => (
              <span key={i} className="inline-block mx-1">
                {item.trim()}
                {i < arr.length - 1 && (
                  <span className={isExport ? 'text-export-foreground/60' : 'text-import-foreground/60'}>
                    {' • '}
                  </span>
                )}
              </span>
            ))
          ) : (
            description
          )}
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute bottom-6 left-6 w-12 h-12 rounded-full opacity-20 mix-blend-overlay" 
             style={{
               background: 'white',
               filter: 'blur(12px)'
             }} 
        />
        <div className="absolute top-6 right-6 w-8 h-8 rounded-full opacity-30 mix-blend-overlay" 
             style={{
               background: 'white',
               filter: 'blur(8px)'
             }} 
        />
      </div>
    </motion.div>
  );
};

export default ProductFeatureCard;
