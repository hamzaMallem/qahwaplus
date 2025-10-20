'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Coffee, 
  Heart, 
  Users, 
  Award,
  ArrowLeft,
  Target,
  Lightbulb
} from 'lucide-react';

export default function AboutPage() {
  const { language, isRTL, t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: language === 'ar' ? 'الحب والشغف' : 'Love & Passion',
      description: language === 'ar' 
        ? 'نحن نحب ما نفعله. كل كوب من القهوة يُعد بحب وشغف للقهوة عالية الجودة.'
        : 'We love what we do. Every cup is crafted with love and passion for high-quality coffee.'
    },
    {
      icon: Users,
      title: language === 'ar' ? 'المجتمع' : 'Community',
      description: language === 'ar'
        ? 'قهوة+ هي أكثر من مجرد مقهى، إنها مكان يجتمع فيه الناس ويتواصلون.'
        : 'Qahwa+ is more than just a coffee shop, it\'s a place where people connect and community thrives.'
    },
    {
      icon: Award,
      title: language === 'ar' ? 'الجودة' : 'Quality',
      description: language === 'ar'
        ? 'نحن نلتزم بأعلى معايير الجودة في كل مشروب نقدمه.'
        : 'We are committed to the highest quality standards in every beverage we serve.'
    },
    {
      icon: Target,
      title: language === 'ar' ? 'التميز' : 'Excellence',
      description: language === 'ar'
        ? 'نسعى دائمًا للتحسن وتقديم أفضل تجربة لعملائنا.'
        : 'We constantly strive to improve and deliver the best experience for our customers.'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: language === 'ar' ? 'البداية' : 'The Beginning',
      description: language === 'ar'
        ? 'بدأنا رحلتنا بشغف بسيط للقهوة الجيدة.'
        : 'We started our journey with a simple passion for good coffee.'
    },
    {
      year: '2021',
      title: language === 'ar' ? 'التوسع' : 'Expansion',
      description: language === 'ar'
        ? 'افتتحنا فرعنا الأول في خالد.'
        : 'We opened our first branch in Khalda.'
    },
    {
      year: '2022',
      title: language === 'ar' ? 'الابتكار' : 'Innovation',
      description: language === 'ar'
        ? 'قدمنا مشروباتنا التوقيعية الفريدة.'
        : 'We introduced our unique signature drinks.'
    },
    {
      year: '2024',
      title: language === 'ar' ? 'المستقبل' : 'The Future',
      description: language === 'ar'
        ? 'نستمر في النمو وتقديم الأفضل لعملائنا.'
        : 'We continue to grow and serve the best to our customers.'
    }
  ];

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
        duration: 0.5
      }
    }
  };

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'rtl' : 'ltr'}`}>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-qahwa-beige to-qahwa-brown/10 py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <Link href="/">
                <Button variant="ghost" className="mb-4">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'العودة' : 'Back'}
                </Button>
              </Link>
              
              <Coffee className="w-16 h-16 text-qahwa-brown mx-auto" />
              <h1 className="text-4xl md:text-5xl font-bold text-qahwa-brown">
                {language === 'ar' ? 'من نحن' : 'About Qahwa+'}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'اكتشف قصة قهوة+ وشغفنا بالقهوة عالية الجودة'
                  : 'Discover the story of Qahwa+ and our passion for exceptional coffee'
                }
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-qahwa-brown mb-6">
                    {language === 'ar' ? 'قصتنا' : 'Our Story'}
                  </h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      {language === 'ar'
                        ? 'ولدت قهوة+ من حب بسيط للقهوة الجيدة وشغف لخلق تجارب لا تُنسى. بدأنا كفريق صغير يعتقد أن القهوة أكثر من مجرد مشروب - إنها لحظة من السعادة والاتصال.'
                        : 'Qahwa+ was born from a simple love for good coffee and a passion for creating unforgettable experiences. We started as a small team that believed coffee is more than just a beverage - it\'s a moment of happiness and connection.'
                      }
                    </p>
                    <p>
                      {language === 'ar'
                        ? 'اليوم، نحن فخورون بخدمة مجتمعنا بأفضل أنواع القهوة والمشروبات المميزة التي يتم إعدادها بعناية فائقة. كل كوب يروي قصة الجودة والالتزام.'
                        : 'Today, we are proud to serve our community with the finest coffee and signature beverages, all crafted with exceptional care. Every cup tells a story of quality and commitment.'
                      }
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full h-64 bg-qahwa-beige rounded-lg flex items-center justify-center">
                    <Coffee className="w-24 h-24 text-qahwa-brown/50" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-qahwa-brown mb-4">
                {language === 'ar' ? 'قيمنا' : 'Our Values'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'المبادئ التي توجه كل ما نفعله'
                  : 'The principles that guide everything we do'
                }
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {values.map((value, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <value.icon className="w-12 h-12 text-qahwa-brown mx-auto mb-4" />
                      <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-qahwa-brown mb-4">
                {language === 'ar' ? 'رحلتنا' : 'Our Journey'}
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {milestones.map((milestone, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-qahwa-brown mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-qahwa-brown text-qahwa-beige">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <Lightbulb className="w-16 h-16 mx-auto" />
              <h2 className="text-3xl font-bold">
                {language === 'ar' ? 'انضم إلى عائلتنا' : 'Join Our Family'}
              </h2>
              <p className="text-lg opacity-90">
                {language === 'ar'
                  ? 'نحن دائمًا نبحث عن المواهب الشغوفة للانضمام إلى فريقنا.'
                  : 'We are always looking for passionate talents to join our team.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button variant="secondary" size="lg" className="bg-qahwa-beige text-qahwa-brown hover:bg-qahwa-beige/90">
                    {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button variant="outline" size="lg" className="border-qahwa-beige text-qahwa-beige hover:bg-qahwa-beige hover:text-qahwa-brown">
                    {t('viewMenu')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}