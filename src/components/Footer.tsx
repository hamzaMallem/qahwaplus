'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Coffee, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { TikTokIcon } from '@/components/icons/TikTokIcon';

export function Footer() {
  const { language, isRTL, t } = useLanguage();

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/qahwa.plus/',
      icon: Instagram,
      hover: 'group-hover:text-[#E1306C]',
    },
    {
      name: 'TikTok',
      href: '#',
      icon: TikTokIcon,
      hover: 'group-hover:text-white',
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      text: 'info@qahwaplus.com',
      href: 'mailto:info@qahwaplus.com',
    },
    {
      icon: Phone,
      text: '+962 7 1234 5678',
      href: 'tel:+962712345678',
    },
    {
      icon: MapPin,
      text: language === 'ar' ? 'عمان، الأردن' : 'Amman, Jordan',
      href: '#',
    },
  ];

  return (
    <footer className="bg-brand-espresso text-brand-cardamom transition-colors dark:bg-[#120A06] dark:text-brand-cardamom/90">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-brand-cardamom" />
              <span className="text-xl font-bold text-brand-cardamom">
                {language === 'ar' ? 'قهوة+' : 'Qahwa+'}
              </span>
            </div>
            <p className="text-sm text-brand-cardamom/80">
              {language === 'ar' 
                ? 'نقدم لك أفضل أنواع القهوة والمشروبات بجودة عالية وطعم لا يُنسى.'
                : 'We serve the finest coffee and beverages with exceptional quality and unforgettable taste.'
              }
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-brand-cardamom">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-brand-cardamom/75 transition-colors hover:text-brand-cardamom">
                {t('home')}
              </Link>
              <Link href="/menu" className="block text-sm text-brand-cardamom/75 transition-colors hover:text-brand-cardamom">
                {t('menu')}
              </Link>
              <Link href="/about" className="block text-sm text-brand-cardamom/75 transition-colors hover:text-brand-cardamom">
                {t('about')}
              </Link>
              <Link href="/contact" className="block text-sm text-brand-cardamom/75 transition-colors hover:text-brand-cardamom">
                {t('contact')}
              </Link>
            </div>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-brand-cardamom">{t('contactUs')}</h3>
            <div className="space-y-2">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center space-x-2 text-sm text-brand-cardamom/75 transition-colors hover:text-brand-cardamom"
                >
                  <info.icon className="h-4 w-4 text-brand-cardamom" />
                  <span>{info.text}</span>
                </a>
              ))}
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-brand-cardamom">{t('followUs')}</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group transition-transform hover:-translate-y-0.5"
                  >
                    <social.icon className={`h-5 w-5 text-brand-cardamom transition-colors ${social.hover}`} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-sm text-brand-cardamom/70">
            © 2024 Qahwa+. {language === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
