'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { language, isRTL, t } = useLanguage();
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();

  const handleCheckout = () => {
    // This would typically integrate with a payment system
    alert(language === 'ar' ? 'تم إرسال الطلب بنجاح!' : 'Order placed successfully!');
    clearCart();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'rtl' : 'ltr'}`}>
      <Navbar />
      
      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="w-6 h-6 text-qahwa-brown" />
                  <h1 className="text-2xl md:text-3xl font-bold text-qahwa-brown">
                    {t('cart')}
                  </h1>
                </div>
              </div>
              
              {items.length > 0 && (
                <Button 
                  variant="outline" 
                  onClick={clearCart}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  {t('clearCart')}
                </Button>
              )}
            </div>
          </motion.div>

          {items.length === 0 ? (
            // Empty Cart
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-16"
            >
              <div className="max-w-md mx-auto">
                <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
                <h2 className="text-2xl font-semibold text-muted-foreground mb-4">
                  {t('cartEmpty')}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {language === 'ar' 
                    ? 'يبدو أن سلتك فارغة. هل تود إضافة بعض العناصر اللذيذة؟'
                    : 'Looks like your cart is empty. Would you like to add some delicious items?'
                  }
                </p>
                <Link href="/menu">
                  <Button className="bg-qahwa-brown hover:bg-qahwa-brown/90 text-white">
                    {t('viewMenu')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ) : (
            // Cart with Items
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-2"
              >
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-6">
                      {language === 'ar' ? 'عناصر السلة' : 'Cart Items'}
                    </h2>
                    
                    <div className="space-y-4">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          variants={itemVariants}
                          className="flex items-center space-x-4 p-4 border rounded-lg"
                        >
                          <div className="relative h-20 w-20 flex-shrink-0">
                            <Image
                              src={item.image}
                              alt={language === 'ar' ? item.name_ar : item.name_en}
                              fill
                              className="object-cover rounded-md"
                              sizes="80px"
                            />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg">
                              {language === 'ar' ? item.name_ar : item.name_en}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {item.category}
                            </p>
                            <p className="font-bold text-qahwa-brown">
                              {item.price} JD × {item.quantity}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            
                            <span className="w-8 text-center font-semibold">
                              {item.quantity}
                            </span>
                            
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="sticky top-24">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-6">
                      {language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>{language === 'ar' ? 'عدد العناصر' : 'Items'}</span>
                        <span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between">
                        <span className="font-medium">{t('subtotal')}</span>
                        <span className="font-bold text-lg">{totalPrice.toFixed(2)} JD</span>
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        {language === 'ar' 
                          ? 'الضريبة والرسوم سيتم حسابها عند الدفع'
                          : 'Tax and fees will be calculated at checkout'
                        }
                      </div>
                      
                      <Button
                        onClick={handleCheckout}
                        className="w-full bg-qahwa-green hover:bg-qahwa-green/90 text-white py-3"
                        size="lg"
                      >
                        {t('orderNow')}
                      </Button>
                      
                      <Link href="/menu">
                        <Button variant="outline" className="w-full">
                          {language === 'ar' ? 'متابعة التسوق' : 'Continue Shopping'}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}