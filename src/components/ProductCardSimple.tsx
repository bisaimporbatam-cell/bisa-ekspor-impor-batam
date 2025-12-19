import { cn } from '@/lib/utils';

interface ProductCardSimpleProps {
  type: 'export' | 'import';
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  image: string;
}

const ProductCardSimple = ({
  type,
  title,
  description,
  icon,
  className,
  image
}: ProductCardSimpleProps) => {
  const isExport = type === 'export';
  
  return (
    <div 
      className={cn(
        'aspect-square rounded-2xl p-8 flex items-center justify-center relative overflow-hidden',
        isExport ? 'bg-export' : 'bg-import',
        'group',
        className
      )}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{
            opacity: 0.5,
            filter: 'brightness(0.8)'
          }}
        />
        <div className={cn(
          'absolute inset-0',
          isExport ? 'bg-export/90' : 'bg-import/90'
        )} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <div className="mb-6">
          {icon}
        </div>
        <h3 className={cn(
          'font-serif text-2xl font-bold mb-2',
          isExport ? 'text-export-foreground' : 'text-import-foreground'
        )}>
          {title}
        </h3>
        <p className={cn(
          'max-w-xs mx-auto',
          isExport ? 'text-export-foreground/80' : 'text-import-foreground/80'
        )}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProductCardSimple;
