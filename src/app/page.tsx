'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { FeaturedMenu } from '@/components/FeaturedMenu';
import { QuickOrder } from '@/components/QuickOrder';
import { Testimonials } from '@/components/Testimonials';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import {
  MapPin,
  Instagram,
  Phone,
  Clock,
  ArrowRight,
  Heart,
  Star,
  Sparkles,
} from 'lucide-react';

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { language, isRTL } = useLanguage();
  const { totalItems } = useCart();

  const galleryImages = [
    '/images/menu/coffe1.jpg',
    '/images/menu/coffe2.jpg',
    '/images/menu/coffe3.jpg',
    '/images/menu/coffe4.jpg',
    '/images/menu/ilustartioncoffe1.jpg',
    '/images/menu/ilustartioncoffe2.jpg',
  ];

  return (
    <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header />

      <main>
        {/* Hero Section - Full Screen with Real Interior Image */}
        <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/menu/coffeeinterior2.jpg"
              alt="Qahwa+ Interior"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Logo */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-6"
              >
                <Image
                  src="/images/menu/logo.jpg"
                  alt="Qahwa+"
                  width={160}
                  height={160}
                  className="mx-auto rounded-3xl shadow-2xl"
                />
              </motion.div>

              {/* Tagline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-5xl md:text-7xl font-bold text-white leading-tight"
              >
                {language === 'ar' ? (
                  <>
                    حيث تلتقي القهوة{' '}
                    <span className="text-brand-rust">بالأصالة</span>
                  </>
                ) : (
                  <>
                    Where Coffee Meets{' '}
                    <span className="text-brand-rust">Authenticity</span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-xl md:text-2xl text-white/95 max-w-2xl mx-auto font-light"
              >
                {language === 'ar'
                  ? 'قهوة مختصة • أجواء دافئة • لحظات لا تُنسى'
                  : 'Specialty Coffee • Warm Atmosphere • Unforgettable Moments'}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-wrap items-center justify-center gap-4 pt-6"
              >
                <Link href="/menu">
                  <Button
                    size="lg"
                    className="bg-brand-rust hover:bg-brand-terracotta text-white rounded-full px-10 py-7 text-lg font-semibold shadow-2xl hover:scale-105 transition-all"
                  >
                    {language === 'ar' ? 'استكشف القائمة' : 'Explore Menu'}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="#location" scroll={false}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/15 backdrop-blur-md border-2 border-white/40 text-white hover:bg-white/25 rounded-full px-10 py-7 text-lg"
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    {language === 'ar' ? 'موقعنا' : 'Find Us'}
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-white/60 flex items-start justify-center p-2"
            >
              <motion.div className="w-1.5 h-2 rounded-full bg-white/80" />
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Banner */}
        <section className="py-16 bg-brand-cream relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(199, 105, 70, 0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { icon: Heart, label: language === 'ar' ? 'عملاء سعداء' : 'Happy Customers', value: '2000+' },
                { icon: Star, label: language === 'ar' ? 'تقييم متميز' : 'Perfect Rating', value: '5.0' },
                { icon: Clock, label: language === 'ar' ? 'نخدمك يومياً' : 'Daily Service', value: '7 AM - 12 AM' },
                { icon: Sparkles, label: language === 'ar' ? 'جودة فائقة' : 'Premium Quality', value: '100%' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="space-y-3"
                >
                  <div className="bg-brand-rust/15 backdrop-blur-sm w-16 h-16 rounded-2xl mx-auto flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-brand-rust" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-brand-charcoal">{stat.value}</div>
                  <div className="text-sm md:text-base text-brand-softGray">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Order */}
        <QuickOrder />

        {/* Featured Menu */}
        <FeaturedMenu />

        {/* Instagram Gallery */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-rust/10 to-brand-coral/10 px-6 py-3 rounded-full mb-6">
                <Instagram className="w-5 h-5 text-brand-rust" />
                <span className="text-base font-bold text-brand-rust tracking-wide">
                  @qahwa.plus
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
                {language === 'ar' ? 'تابع رحلتنا' : 'Follow Our Journey'}
              </h2>
              <p className="text-xl text-brand-softGray max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'اكتشف أحدث إبداعاتنا وأجواءنا الدافئة على انستغرام'
                  : 'Discover our latest creations and cozy vibes on Instagram'}
              </p>
            </motion.div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
              {galleryImages.map((image, index) => (
                <motion.a
                  key={index}
                  href="https://www.instagram.com/qahwa.plus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative aspect-square group overflow-hidden rounded-3xl shadow-lg cursor-pointer"
                >
                  <Image
                    src={image}
                    alt={`Qahwa+ Gallery ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-rust/80 via-brand-rust/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <Instagram className="w-10 h-10 text-white" />
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center mt-12"
            >
              <a
                href="https://www.instagram.com/qahwa.plus/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-brand-rust hover:text-brand-terracotta font-bold text-lg transition-colors group"
              >
                {language === 'ar' ? 'شاهد المزيد على انستغرام' : 'View More on Instagram'}
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="relative py-24 bg-brand-cream">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-5xl md:text-6xl font-bold text-brand-charcoal mb-6">
                    {language === 'ar' ? 'تعال وزرنا' : 'Come Visit Us'}
                  </h2>
                  <p className="text-xl text-brand-softGray leading-relaxed">
                    {language === 'ar'
                      ? 'استمتع بقهوتك المفضلة في أجوائنا الدافئة والمريحة'
                      : 'Enjoy your favorite coffee in our warm and cozy atmosphere'}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-brand-rust/10 p-3 rounded-xl">
                      <MapPin className="w-7 h-7 text-brand-rust" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-charcoal text-lg mb-2">
                        {language === 'ar' ? 'العنوان' : 'Location'}
                      </h3>
                      <p className="text-brand-softGray text-base">
                        {language === 'ar' ? 'عمان، الأردن' : 'Amman, Jordan'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-brand-rust/10 p-3 rounded-xl">
                      <Clock className="w-7 h-7 text-brand-rust" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-charcoal text-lg mb-2">
                        {language === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
                      </h3>
                      <p className="text-brand-softGray text-base">
                        {language === 'ar' ? 'يومياً: ٧ صباحاً - ١٢ منتصف الليل' : 'Daily: 7 AM - 12 AM'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-brand-rust/10 p-3 rounded-xl">
                      <Phone className="w-7 h-7 text-brand-rust" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-charcoal text-lg mb-2">
                        {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                      </h3>
                      <a
                        href="tel:+962712345678"
                        className="text-brand-rust hover:text-brand-terracotta transition-colors text-base font-medium"
                      >
                        +962 7 1234 5678
                      </a>
                    </div>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="bg-brand-rust hover:bg-brand-terracotta text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg"
                >
                  <a
                    href="https://maps.google.com/?q=Qahwa%2B%2C+Amman%2C+Jordan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    {language === 'ar' ? 'احصل على الاتجاهات' : 'Get Directions'}
                  </a>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
                  <Image
                    src="/images/menu/coffebynight.jpg"
                    alt="Qahwa+ at Night"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-rust/20 rounded-3xl -z-10" />
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-coral/20 rounded-3xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />
      </main>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
