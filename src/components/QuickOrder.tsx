'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import {
  Coffee,
  Plus,
  Minus,
  X,
  Check,
  Zap,
  Clock,
} from 'lucide-react';

const quickOrderItems = [
  {
    id: 1,
    name_en: 'Espresso',
    name_ar: 'إسبريسو',
    price: 0.8,
    time: '2 min',
    category: 'Hot Drinks',
    emoji: '☕',
  },
  {
    id: 2,
    name_en: 'Cappuccino',
    name_ar: 'كابتشينو',
    price: 1.2,
    time: '3 min',
    category: 'Hot Drinks',
    emoji: '☕',
  },
  {
    id: 3,
    name_en: 'Iced Latte',
    name_ar: 'لاتيه مثلج',
    price: 1.5,
    time: '4 min',
    category: 'Cold Drinks',
    emoji: '🧊',
  },
  {
    id: 4,
    name_en: 'Turkish Coffee',
    name_ar: 'قهوة تركية',
    price: 1.0,
    time: '5 min',
    category: 'Hot Drinks',
    emoji: '☕',
  },
];

export function QuickOrder() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<typeof quickOrderItems[0] | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { language, isRTL } = useLanguage();
  const { addItem } = useCart();

  const handleQuickAdd = (item: typeof quickOrderItems[0]) => {
    setSelectedItem(item);
    setQuantity(1);
    setIsOpen(true);
  };

  const handleAddToCart = () => {
    if (selectedItem) {
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: selectedItem.id,
          name_en: selectedItem.name_en,
          name_ar: selectedItem.name_ar,
          price: selectedItem.price,
          category: selectedItem.category,
          image: '/images/menu/default.jpg',
          quantity: 1,
        });
      }
      setAddedToCart(true);
      setTimeout(() => {
        setAddedToCart(false);
        setIsOpen(false);
        setSelectedItem(null);
      }, 1500);
    }
  };

  return (
    <section className="py-12 bg-gradient-to-br from-brand-rust/5 to-brandAccent-saffron/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-brand-rust/10 px-4 py-2 rounded-full mb-4">
            <Zap className="w-4 h-4 text-brand-rust" />
            <span className="text-sm font-semibold text-brand-rust">
              {language === 'ar' ? 'اطلب بسرعة' : 'QUICK ORDER'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal mb-3">
            {language === 'ar' ? 'طلب سريع' : 'Order in Seconds'}
          </h2>
          <p className="text-brand-softGray max-w-xl mx-auto">
            {language === 'ar'
              ? 'اختر مشروبك المفضل واطلبه بنقرة واحدة'
              : 'Choose your favorite drink and order with one tap'}
          </p>
        </motion.div>

        {/* Quick Order Grid */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto ${
            isRTL ? 'rtl' : 'ltr'
          }`}
        >
          {quickOrderItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickAdd(item)}
                className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-rust/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label={language === 'ar' ? `إضافة ${item.name_ar}` : `Add ${item.name_en}`}
              >
                <Card className="border-none bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 text-center space-y-3">
                    {/* Emoji Icon */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="text-5xl mb-2"
                    >
                      {item.emoji}
                    </motion.div>

                    {/* Item Name */}
                    <h3 className="font-bold text-brand-charcoal text-sm">
                      {language === 'ar' ? item.name_ar : item.name_en}
                    </h3>

                    {/* Price and Time */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-rust">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="flex items-center gap-1 text-brand-softGray">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </span>
                    </div>

                    {/* Quick Add Indicator */}
                    <div
                      className="inline-flex w-full items-center justify-center gap-1 rounded-full bg-brand-rust text-brand-charcoal py-2 text-xs font-semibold transition-colors duration-300 group-hover:bg-brand-terracotta shadow-md"
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{language === 'ar' ? 'اطلب الآن' : 'Tap to add'}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Order Modal */}
      <AnimatePresence>
        {isOpen && selectedItem && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 max-w-md z-50"
            >
              <Card className="border-none bg-white shadow-2xl rounded-3xl overflow-hidden">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-brand-rust to-brand-terracotta p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">
                        {language === 'ar' ? 'تخصيص طلبك' : 'Customize Your Order'}
                      </h3>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                        aria-label="Close"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl mb-3">{selectedItem.emoji}</div>
                      <h4 className="text-2xl font-bold">
                        {language === 'ar' ? selectedItem.name_ar : selectedItem.name_en}
                      </h4>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6 bg-white">
                    {/* Quantity Selector */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-brand-charcoal">
                        {language === 'ar' ? 'الكمية' : 'Quantity'}
                      </label>
                      <div className="flex items-center justify-center gap-4">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="rounded-full w-12 h-12 border-2"
                          disabled={quantity <= 1}
                        >
                          <Minus className="w-5 h-5" />
                        </Button>
                        <motion.div
                          key={quantity}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="text-4xl font-bold text-brand-charcoal w-16 text-center"
                        >
                          {quantity}
                        </motion.div>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.min(10, quantity + 1))}
                          className="rounded-full w-12 h-12 border-2"
                          disabled={quantity >= 10}
                        >
                          <Plus className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>

                    {/* Price Summary */}
                    <div className="bg-brand-cream/50 rounded-2xl p-4 space-y-2 border">
                      <div className="flex justify-between text-sm">
                        <span className="text-brand-softGray">
                          {language === 'ar' ? 'السعر لكل وحدة' : 'Price per item'}
                        </span>
                        <span className="font-semibold text-brand-charcoal">${selectedItem.price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-brand-softGray">
                          {language === 'ar' ? 'الكمية' : 'Quantity'}
                        </span>
                        <span className="font-semibold text-brand-charcoal">× {quantity}</span>
                      </div>
                      <div className="border-t border-brand-charcoal/10 pt-2 flex justify-between">
                        <span className="font-bold text-brand-charcoal">
                          {language === 'ar' ? 'الإجمالي' : 'Total'}
                        </span>
                        <span className="text-2xl font-bold text-brand-rust">
                          ${(selectedItem.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <AnimatePresence mode="wait">
                      {!addedToCart ? (
                        <motion.div
                          key="add-button"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Button
                            onClick={handleAddToCart}
                            size="lg"
                            className="w-full bg-brand-rust hover:bg-brand-terracotta text-white rounded-full py-6 text-lg font-semibold"
                          >
                            <Plus className="w-5 h-5 mr-2" />
                            {language === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="success"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="flex items-center justify-center gap-2 py-6 text-brand-rust"
                        >
                          <Check className="w-8 h-8" />
                          <span className="text-xl font-bold">
                            {language === 'ar' ? 'تمت الإضافة!' : 'Added!'}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
