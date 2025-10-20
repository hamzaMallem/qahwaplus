'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import {
  MapPin,
  Truck,
  Instagram,
  Phone,
  Mail,
  Navigation,
  Coffee,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { TikTokIcon } from '@/components/icons/TikTokIcon';
import { PatternOverlay } from '@/components/ui/pattern-overlay';
import { PrimaryCTA } from '@/components/ui/primary-cta';

const heroVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { language, isRTL, t } = useLanguage();
  const { totalItems } = useCart();

  const heroHighlights = [
    language === 'ar' ? 'تحميص يومي' : 'Daily roasting',
    language === 'ar' ? 'مشروبات موسمية' : 'Seasonal beverages',
    language === 'ar' ? 'حلويات طازجة' : 'Fresh desserts',
  ];

  const branches = [
    {
      name: t('khalda'),
      address: language === 'ar' ? 'شارع مكة، خالد، عمان' : 'Mecca Street, Khalda, Amman',
      mapsLink: 'https://maps.google.com/?q=Khalda+Amman+Jordan',
      phone: '+962 6 1234 567',
    },
    {
      name: t('other'),
      address: language === 'ar' ? 'شارع رغدان، عمان' : 'Raghadan Street, Amman',
      mapsLink: 'https://maps.google.com/?q=Raghadan+Amman+Jordan',
      phone: '+962 6 7654 321',
    },
  ];

  const deliveryPartners = [
    {
      name: 'Careem',
      nameAr: 'كريم',
      color:
        'bg-brandAccent-saffron text-brand-espresso dark:bg-brandAccent-saffron/90 dark:text-brand-espresso',
      href: 'https://www.careem.com/food',
    },
    {
      name: 'Talabat',
      nameAr: 'طلبات',
      color:
        'bg-brandAccent-turkish text-white dark:bg-brandAccent-turkish/90 dark:text-white',
      href: 'https://www.talabat.com/jordan',
    },
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://www.instagram.com/qahwa.plus/',
      bg: 'from-brandAccent-saffron to-brandAccent-turkish',
    },
    {
      name: 'TikTok',
      icon: TikTokIcon,
      href: '#',
      bg: 'from-neutral-950 to-neutral-800',
    },
  ];

  const contactActions = [
    {
      icon: Mail,
      label: 'info@qahwaplus.com',
      href: 'mailto:info@qahwaplus.com',
    },
    {
      icon: Phone,
      label: '+962 7 1234 5678',
      href: 'tel:+962712345678',
    },
  ];

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'rtl' : 'ltr'}`}>
      <Navbar />

      <main className="pb-20">
        <div className="mx-auto max-w-6xl px-4 pt-16 space-y-14">
          <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]"
          >
            <motion.div variants={heroVariants}>
              <Card className="relative overflow-hidden border-none bg-brand-espresso text-brand-cream shadow-elevated rounded-3xl">
                <PatternOverlay size="48px" opacity={0.2} />
                <div className="absolute -right-16 -top-16 size-56 rounded-full bg-brandAccent-saffron/30 blur-3xl" />
                <CardContent className="relative space-y-8 px-10 py-16">
                  <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-2 text-sm font-medium tracking-wide">
                    <Sparkles className="size-4 text-brandAccent-saffron" />
                    {language === 'ar' ? 'نكهات مستوحاة من التقاليد' : 'Flavors inspired by tradition'}
                  </div>

                  <div className="space-y-4">
                    <h1 className="text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
                      {t('welcome')}
                    </h1>
                    <p className="max-w-xl text-base leading-relaxed text-brand-cardamom/90 md:text-lg">
                      {t('tagline')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {heroHighlights.map((item) => (
                      <span
                        key={item}
                        className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.18em]"
                      >
                        <span className="size-1.5 rounded-full bg-brandAccent-saffron" />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <PrimaryCTA onClick={() => setIsCartOpen(true)}>
                      {t('orderNow')}
                      <ArrowRight className="size-4" />
                    </PrimaryCTA>
                    <Link href="/menu">
                      <Button
                        variant="ghost"
                        size="lg"
                        className="rounded-full border border-white/30 bg-transparent px-6 py-3 text-base text-brand-cream hover:bg-white/10"
                      >
                        {t('viewMenu')}
                      </Button>
                    </Link>
                  </div>

                  {totalItems > 0 && (
                    <div className="flex items-center gap-3 text-sm text-brand-cardamom">
                      <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-sm font-semibold">
                        {totalItems}
                      </div>
                      <span>{language === 'ar' ? 'عناصر في سلتك جاهزة' : 'Items waiting in your cart'}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={heroVariants} className="flex flex-col gap-6">
              <Card className="relative overflow-hidden border-none bg-brand-cream/90 text-brand-espresso shadow-soft rounded-3xl dark:bg-brand-espresso/75 dark:text-brand-cardamom">
                <PatternOverlay variant="tile" size="28px" opacity={0.35} />
                <CardContent className="relative space-y-6 px-8 py-10">
                  <div className="flex items-center gap-3">
                    <Coffee className="size-8 text-brand-pistachio dark:text-brand-cardamom" />
                    <div>
                      <h2 className="text-xl font-semibold tracking-tight dark:text-brand-cardamom">
                        {language === 'ar' ? 'روتينك الصباحي يبدأ هنا' : 'Your morning ritual starts here'}
                      </h2>
                      <p className="text-sm text-muted-foreground dark:text-brand-cardamom/80">
                        {language === 'ar'
                          ? 'حرفية في كل كوب من القهوة المختصة والحلويات المصنوعة محليًا.'
                          : 'Craftsmanship in every cup of specialty coffee and locally made desserts.'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {contactActions.map((action) => (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="group flex items-center justify-between rounded-2xl border border-brand-espresso/10 bg-white/60 px-4 py-3 text-sm text-brand-espresso transition-colors hover:border-brand-pistachio/40 hover:bg-brand-cream dark:border-white/10 dark:bg-white/5 dark:text-brand-cardamom dark:hover:bg-brand-espresso/60 dark:hover:border-brand-pistachio/50"
                      >
                        <div className="flex items-center gap-3">
                          <action.icon className="size-5 text-brand-pistachio dark:text-brand-cardamom" />
                          <span>{action.label}</span>
                        </div>
                        <ArrowRight className="size-4 text-brand-pistachio opacity-0 transition-opacity group-hover:opacity-100 dark:text-brand-cardamom" />
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden border-none bg-white text-brand-espresso shadow-soft rounded-3xl dark:bg-brand-espresso/65 dark:text-brand-cardamom">
                <PatternOverlay variant="tile" size="22px" opacity={0.15} />
                <CardContent className="relative space-y-5 px-8 py-9">
                  <h3 className="text-lg font-semibold dark:text-brand-cardamom">
                    {language === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
                  </h3>
                  <div className="grid gap-3 text-sm text-muted-foreground dark:text-brand-cardamom/80">
                    <div className="flex items-center justify-between rounded-2xl border border-brand-espresso/5 bg-brand-sand/40 px-4 py-2 dark:border-white/10 dark:bg-white/5">
                      <span>{language === 'ar' ? 'الأحد - الخميس' : 'Sunday – Thursday'}</span>
                      <span>{language === 'ar' ? '٧:٠٠ ص - ١١:٠٠ م' : '7:00 AM – 11:00 PM'}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-brand-espresso/5 bg-brand-sand/40 px-4 py-2 dark:border-white/10 dark:bg-white/5">
                      <span>{language === 'ar' ? 'الجمعة - السبت' : 'Friday – Saturday'}</span>
                      <span>{language === 'ar' ? '٨:٠٠ ص - ١٢:٠٠ ص' : '8:00 AM – 12:00 AM'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 md:grid-cols-2"
          >
            <Card className="relative overflow-hidden border-none bg-white shadow-soft rounded-3xl dark:bg-brand-espresso/70 dark:text-brand-cardamom">
              <PatternOverlay size="36px" opacity={0.12} />
              <CardContent className="relative space-y-6 px-8 py-10">
                <div className="flex items-center gap-3">
                  <MapPin className="size-6 text-brand-pistachio dark:text-brand-cardamom" />
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-espresso dark:text-brand-cardamom">
                      {t('locations')}
                    </h2>
                    <p className="text-sm text-muted-foreground dark:text-brand-cardamom/80">
                      {language === 'ar'
                        ? 'اختر أقرب فرع واستمتع بأجواء قهوة+ الحميمية.'
                        : 'Choose the branch that fits your rhythm and enjoy the warmth of Qahwa+.'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {branches.map((branch) => (
                    <div
                      key={branch.name}
                      className="rounded-2xl border border-brand-espresso/10 bg-brand-cream/80 p-4 dark:border-white/10 dark:bg-white/5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-brand-espresso dark:text-brand-cardamom">
                            {branch.name}
                          </h3>
                          <p className="text-sm text-muted-foreground dark:text-brand-cardamom/70">
                            {branch.address}
                          </p>
                        </div>
                        <Button
                          asChild
                          variant="ghost"
                          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-pistachio hover:bg-brand-cream dark:bg-white/10 dark:text-brand-cardamom dark:hover:bg-white/15"
                        >
                          <Link href={branch.mapsLink} target="_blank" rel="noopener noreferrer">
                            <div className="flex items-center gap-2">
                              <Navigation className="size-4" />
                              {language === 'ar' ? 'الخريطة' : 'Map'}
                            </div>
                          </Link>
                        </Button>
                      </div>
                      <Link
                        href={`tel:${branch.phone}`}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-pistachio hover:text-brand-pistachio/80 dark:text-brand-cardamom"
                      >
                        <Phone className="size-4" />
                        {branch.phone}
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border-none bg-brand-sand/60 shadow-soft rounded-3xl dark:bg-brand-espresso/70 dark:text-brand-cardamom">
              <PatternOverlay variant="tile" size="26px" opacity={0.15} />
              <CardContent className="relative space-y-6 px-8 py-10">
                <div className="flex items-center gap-3">
                  <Truck className="size-6 text-brand-pistachio dark:text-brand-cardamom" />
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-espresso dark:text-brand-cardamom">
                      {t('delivery')}
                    </h2>
                    <p className="text-sm text-muted-foreground dark:text-brand-cardamom/80">
                      {language === 'ar'
                        ? 'اختر شريك التوصيل المفضل لديك واستمتع بالقهوة أينما كنت.'
                        : 'Pick your delivery partner and let your favorite cup come to you.'}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {deliveryPartners.map((partner) => (
                    <Link
                      key={partner.name}
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between rounded-full px-6 py-4 text-base font-semibold shadow-md shadow-black/5 transition-transform hover:-translate-y-0.5 ${partner.color}`}
                    >
                      <span>
                        {language === 'ar'
                          ? `${partner.nameAr} - ${partner.name}`
                          : `${partner.name} – ${partner.nameAr}`}
                      </span>
                      <Truck className="size-5" />
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="relative overflow-hidden border-none bg-brand-espresso text-brand-cream shadow-elevated rounded-3xl">
              <PatternOverlay size="42px" opacity={0.25} />
              <CardContent className="relative px-8 py-12">
                <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
                  <div className="space-y-3">
                    <h2 className="text-3xl font-semibold">{t('followUs')}</h2>
                    <p className="max-w-xl text-base text-brand-cardamom/90">
                      {language === 'ar'
                        ? 'انضم إلينا على منصات التواصل الاجتماعي للتمتع بالقصص اليومية والعروض الموسمية.'
                        : 'Join us online for daily brews, barista stories, and seasonal drops.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4">
                    {socialLinks.map((social) => (
                      <Link
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${social.bg} shadow-lg shadow-black/20 transition-transform hover:-translate-y-1`}
                      >
                        <social.icon className="size-7 text-white transition-transform group-hover:scale-110" />
                      </Link>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </main>

      <Footer />

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
