'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import {
  Coffee,
  Menu,
  X,
  ShoppingBag,
  Sun,
  Moon,
  Globe,
  Phone,
  MapPin,
} from 'lucide-react';
import { useTheme } from 'next-themes';

const navLinks = [
  { href: '/', labelEn: 'Home', labelAr: 'الرئيسية' },
  { href: '/store', labelEn: 'Store', labelAr: 'المتجر' },
  { href: '/menu', labelEn: 'Menu', labelAr: 'القائمة' },
  { href: '/about', labelEn: 'About', labelAr: 'من نحن' },
  { href: '/contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, isRTL } = useLanguage();
  const { totalItems } = useCart();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-xl border-b border-brand-rust/20'
            : 'bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-md shadow-md border-b border-brand-rust/10'
        } ${isRTL ? 'rtl' : 'ltr'}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-brand-rust/20 rounded-full blur-md group-hover:blur-lg transition-all" />
                <Coffee className="w-10 h-10 text-brand-rust relative z-10" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-brand-charcoal drop-shadow-sm">
                  Qahwa+
                </span>
                <span className="text-xs text-brand-rust tracking-wider font-semibold">
                  {language === 'ar' ? 'قهوة مميزة' : 'SPECIALTY COFFEE'}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group text-brand-charcoal font-semibold text-[15px] transition-colors hover:text-brand-rust"
                >
                  {language === 'ar' ? link.labelAr : link.labelEn}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-rust to-brand-terracotta group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="rounded-full hover:bg-brand-cream text-brand-charcoal hover:text-brand-rust transition-colors"
                aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                <Globe className="w-5 h-5" />
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="rounded-full hover:bg-brand-cream text-brand-charcoal hover:text-brand-rust transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>

              {/* Cart Button */}
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative rounded-full hover:bg-brand-cream text-brand-charcoal hover:text-brand-rust transition-colors"
                  aria-label={`Cart with ${totalItems} items`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-brand-rust text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-lg"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden rounded-full hover:bg-brand-cream text-brand-charcoal hover:text-brand-rust transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              style={{ top: '80px' }}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: isRTL ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed ${
                isRTL ? 'left-0' : 'right-0'
              } top-20 bottom-0 w-80 bg-white z-50 lg:hidden overflow-y-auto`}
            >
              <div className="p-6 space-y-6">
                {/* Navigation Links */}
                <nav className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-4 rounded-2xl text-brand-espresso font-semibold text-lg hover:bg-brand-sand transition-colors"
                      >
                        {language === 'ar' ? link.labelAr : link.labelEn}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="border-t border-brand-espresso/10 pt-6 space-y-4">
                  {/* Contact Info */}
                  <div className="space-y-3">
                    <a
                      href="tel:+962712345678"
                      className="flex items-center gap-3 p-3 rounded-xl bg-brand-sand/50 hover:bg-brand-sand transition-colors"
                    >
                      <Phone className="w-5 h-5 text-brand-pistachio" />
                      <div>
                        <p className="text-xs text-brand-caramel">
                          {language === 'ar' ? 'اتصل بنا' : 'Call us'}
                        </p>
                        <p className="font-semibold text-brand-espresso">
                          +962 7 1234 5678
                        </p>
                      </div>
                    </a>

                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-brand-sand/50 hover:bg-brand-sand transition-colors"
                    >
                      <MapPin className="w-5 h-5 text-brand-pistachio" />
                      <div>
                        <p className="text-xs text-brand-caramel">
                          {language === 'ar' ? 'موقعنا' : 'Find us'}
                        </p>
                        <p className="font-semibold text-brand-espresso">
                          {language === 'ar' ? 'عمان، الأردن' : 'Amman, Jordan'}
                        </p>
                      </div>
                    </a>
                  </div>

                  {/* CTA Button */}
                  <Link href="/menu" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-brand-pistachio hover:bg-brand-pistachio/90 text-white rounded-full py-6 text-lg font-semibold">
                      {language === 'ar' ? 'اطلب الآن' : 'Order Now'}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
