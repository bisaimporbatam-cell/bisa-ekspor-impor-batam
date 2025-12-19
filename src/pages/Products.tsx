import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Package, Ship } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ProductCard from '@/components/ProductCard';
import { productAPI } from '@/lib/api';

interface Product {
  id: string;
  key: string;
  image: string;
  nameId: string;
  descId: string;
  nameEn?: string;
  descEn?: string;
  isActive?: boolean;
}

const Products: React.FC = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('');

  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        const response = await productAPI.getAll(true);
        return response.data;
      } catch (err) {
        console.error('Error fetching products:', err);
        throw new Error('Gagal memuat produk. Silakan coba lagi nanti.');
      }
    },
  });

  const filteredProducts = products.filter((product) => {
    if (filter === 'all') return true;
    return product.key === filter;
  });

  const searchedProducts = filteredProducts.filter((product) => {
    return product.nameId.toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (error) {
    return (
      <Layout>
        <PageHeader title="Produk" subtitle="Daftar produk ekspor kami" />
        <section className="py-12">
          <div className="container">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚠️</span>
              </div>
              <h3 className="text-xl font-medium text-red-600 mb-2">Terjadi Kesalahan</h3>
              <p className="text-muted-foreground">Gagal memuat daftar produk. Silakan muat ulang halaman.</p>
              <Button 
                onClick={() => window.location.reload()} 
                variant="outline" 
                className="mt-4"
              >
                Muat Ulang
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader 
        title={t('products.title', 'Produk Ekspor')} 
        subtitle={t('products.subtitle', 'Temukan produk-produk unggulan kami yang siap memenuhi kebutuhan pasar global')} 
      />
      
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Feature Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8 mb-16"
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-export/5 to-export/10 p-8 border border-border/50">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-export/10"></div>
              <div className="relative z-10">
                <Package 
                  className="w-16 h-16 text-export mb-6" 
                  strokeWidth={1.5}
                />
                <h3 className="text-2xl font-bold mb-3">Agricultural Products</h3>
                <p className="text-muted-foreground">Coconut • Coffee • Sugar • Spices • Vanilla • Cinnamon</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-import/5 to-import/10 p-8 border border-border/50">
              <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-import/10"></div>
              <div className="relative z-10">
                <Ship 
                  className="w-16 h-16 text-import mb-6" 
                  strokeWidth={1.5}
                />
                <h3 className="text-2xl font-bold mb-3">Global Sourcing</h3>
                <p className="text-muted-foreground">B2B Trading • Distribution • Logistics • Compliance</p>
              </div>
            </div>
          </motion.div>

          {/* KBLI Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-16 p-8 rounded-3xl backdrop-blur-sm bg-background/50 border border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="bg-export/10 p-4 rounded-2xl">
                <Package className="w-8 h-8 text-export" />
              </div>
              <p className="text-foreground/90 text-center md:text-left">
                <span className="font-bold bg-gradient-to-r from-export to-export/80 bg-clip-text text-transparent">
                  KBLI 46319 Compliant
                </span>
                <span className="mx-2 text-muted-foreground">—</span>
                Semua produk yang tercantum adalah produk pertanian dan minuman yang memenuhi syarat untuk perdagangan ekspor grosir di bawah peraturan Indonesia.
              </p>
            </div>
          </motion.div>

          {/* Product List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="text-center">
              <h3 className="font-serif text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent mb-3">
                {t('products.featured', 'Produk Unggulan Kami')}
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('products.featuredSubtitle', 'Kualitas terbaik dari berbagai komoditas unggulan Indonesia yang siap memenuhi kebutuhan pasar global.')}
              </p>
              <div className="flex justify-center mb-6">
                <input 
                  type="search" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  placeholder="Cari produk" 
                  className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 p-4 pl-10 text-sm text-foreground/90 rounded-full bg-background/50 border border-border/50 focus:ring-2 focus:ring-export/50"
                />
                <select 
                  value={filter} 
                  onChange={(e) => setFilter(e.target.value)} 
                  className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 p-4 pl-10 text-sm text-foreground/90 rounded-full bg-background/50 border border-border/50 focus:ring-2 focus:ring-export/50"
                >
                  <option value="all">Semua</option>
                  <option value="coffee">Kopi</option>
                  <option value="cocoa">Kakao</option>
                  <option value="nutmeg">Pala</option>
                  <option value="clove">Cengkeh</option>
                  <option value="pepper">Lada</option>
                  <option value="cinnamon">Kayu Manis</option>
                </select>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                [
                  { id: '1', key: 'coffee', image: '/products/coffee.webp', nameId: 'Kopi', descId: 'Biji kopi berkualitas tinggi' },
                  { id: '2', key: 'cocoa', image: '/products/cocoa.jpg', nameId: 'Kakao', descId: 'Biji kakao pilihan' },
                  { id: '3', key: 'nutmeg', image: '/products/nutmeg.jpg', nameId: 'Pala', descId: 'Pala kualitas ekspor' },
                  { id: '4', key: 'clove', image: '/products/clove.jpeg', nameId: 'Cengkeh', descId: 'Cengkeh kualitas premium' },
                  { id: '5', key: 'pepper', image: '/products/pepper.jpg', nameId: 'Lada', descId: 'Lada hitam kualitas terbaik' },
                  { id: '6', key: 'cinnamon', image: '/products/cinnamon.jpg', nameId: 'Kayu Manis', descId: 'Kulit kayu manis asli' },
                ].map((product, index) => (
                  <ProductCard
                    key={product.id}
                    productKey={product.key}
                    image={product.image}
                    index={index}
                  />
                ))
              ) : (
                products.map((product: Product, index: number) => (
                  <ProductCard
                    key={product.id}
                    productKey={product.key}
                    image={product.image}
                    index={index}
                  />
                ))
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
