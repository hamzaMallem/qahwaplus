'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Coffee, Plus, Star, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const featuredItems = [
  {
    id: 1,
    name_en: 'Iced Turkish Coffee',
    name_ar: 'قهوة تركية مثلجة',
    price: 1.5,
    image: '/images/menu/iced-turkish.jpg',
    category: 'Signatures',
    rating: 4.9,
    orders: 234,
    badge: 'Bestseller',
  },
  {
    id: 4,
    name_en: 'Lotus Latte',
    name_ar: 'لاتيه لوتس',
    price: 2.0,
    image: '/images/menu/lotus-latte.jpg',
    category: 'Signatures',
    rating: 4.8,
    orders: 189,
    badge: 'Trending',
  },
  {
    id: 3,
    name_en: 'Shakemisu',
    name_ar: 'شاكميسو',
    price: 2.5,
    image: '/images/menu/shakemisu.jpg',
    category: 'Signatures',
    rating: 4.7,
    orders: 156,
    badge: 'New',
  },
];

export function FeaturedMenu() {
  const { language, isRTL } = useLanguage();
  const { addItem } = useCart();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const handleAddToCart = (item: typeof featuredItems[0]) => {
    addItem({
      id: item.id,
      name_en: item.name_en,
      name_ar: item.name_ar,
      price: item.price,
      category: item.category,
      image: item.image,
      quantity: 1,
    });
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-brand-rust/10 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-brand-rust" />
            <span className="text-sm font-semibold text-brand-charcoal">
              {language === 'ar' ? 'الأكثر طلباً' : 'TRENDING NOW'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">
            {language === 'ar' ? 'قائمتنا المميزة' : 'Featured Menu'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar'
              ? 'اكتشف أشهر مشروباتنا التي يحبها عملاؤنا'
              : 'Discover our most loved beverages crafted with passion'}
          </p>
        </motion.div>

        {/* Featured Items Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${
            isRTL ? 'rtl' : 'ltr'
          }`}
        >
          {featuredItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <Card className="group relative overflow-hidden border-none bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-3xl">
                <CardContent className="p-0">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden rounded-t-3xl">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <Image
                        src={item.image}
                        alt={language === 'ar' ? item.name_ar : item.name_en}
                        fill
                        className="object-cover"
                      />
                    </motion.div>

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${
                          item.badge === 'Bestseller'
                            ? 'bg-brand-rust text-white'
                            : item.badge === 'Trending'
                            ? 'bg-brandAccent-saffron text-white'
                            : 'bg-brand-coral text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    {/* Quick Add Button */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      onClick={() => handleAddToCart(item)}
                      className="absolute bottom-4 right-4 bg-white text-brand-rust p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                      aria-label={`Add ${item.name_en} to cart`}
                    >
                      <Plus className="w-5 h-5" />
                    </motion.button>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4 bg-white">
                    <div>
                      <h3 className="text-xl font-bold text-brand-charcoal mb-1">
                        {language === 'ar' ? item.name_ar : item.name_en}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-brand-softGray">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-brandAccent-saffron text-brandAccent-saffron" />
                          <span className="font-semibold text-brand-charcoal">{item.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Coffee className="w-4 h-4 text-brand-softGray" />
                          <span className="text-brand-softGray">
                            {item.orders} {language === 'ar' ? 'طلب' : 'orders'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-3xl font-bold text-brand-rust">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <Button
                        onClick={() => handleAddToCart(item)}
                        className="bg-brand-rust hover:bg-brand-terracotta !text-black rounded-full px-6 font-semibold shadow-md"
                      >
                        {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 "
        >
          <Link href="/menu">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-6 text-lg border-2 border-brand-rust text-brand-rust hover:bg-brand-rust hover:text-white transition-all"
            >
              {language === 'ar' ? 'عرض القائمة الكاملة' : 'View Full Menu'}
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
