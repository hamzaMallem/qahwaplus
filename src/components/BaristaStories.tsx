'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Coffee, Users, Sparkles } from 'lucide-react';
import Image from 'next/image';

const stories = [
  {
    id: 1,
    icon: Coffee,
    title: 'The Perfect Brew',
    titleAr: 'التحضير المثالي',
    description:
      'Each cup is carefully crafted by our expert baristas who have years of experience in specialty coffee.',
    descriptionAr:
      'كل كوب يُحضر بعناية من قبل خبراء البارستا لدينا الذين لديهم سنوات من الخبرة في القهوة المختصة.',
    image: '/images/stories/brewing.jpg',
    color: 'from-brand-pistachio to-brand-mint',
  },
  {
    id: 2,
    icon: Heart,
    title: 'Community First',
    titleAr: 'المجتمع أولاً',
    description:
      'We believe in building relationships. Every customer is part of our growing Qahwa+ family.',
    descriptionAr:
      'نؤمن ببناء العلاقات. كل عميل هو جزء من عائلة قهوة+ المتنامية.',
    image: '/images/stories/community.jpg',
    color: 'from-brand-saffron to-brand-turkish',
  },
  {
    id: 3,
    icon: Sparkles,
    title: 'Quality Beans',
    titleAr: 'حبوب عالية الجودة',
    description:
      'We source the finest beans from ethical suppliers around the world, roasted fresh daily.',
    descriptionAr:
      'نحصل على أفضل الحبوب من موردين أخلاقيين حول العالم، محمصة طازجة يومياً.',
    image: '/images/stories/beans.jpg',
    color: 'from-brand-caramel to-brand-espresso',
  },
];

export function BaristaStories() {
  const { language, isRTL } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-brand-cream/30 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-brand-espresso/10 px-4 py-2 rounded-full mb-4">
            <Users className="w-4 h-4 text-brand-espresso" />
            <span className="text-sm font-semibold text-brand-espresso">
              {language === 'ar' ? 'قصتنا' : 'OUR STORY'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso mb-4">
            {language === 'ar' ? 'شغف وراء كل كوب' : 'The Passion Behind Every Cup'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar'
              ? 'اكتشف ما يجعل قهوة+ مميزة'
              : 'Discover what makes Qahwa+ special'}
          </p>
        </motion.div>

        {/* Stories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${isRTL ? 'rtl' : 'ltr'}`}
        >
          {stories.map((story, index) => {
            const Icon = story.icon;
            return (
              <motion.div key={story.id} variants={itemVariants}>
                <Card className="group relative overflow-hidden border-none bg-white shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl h-full">
                  <CardContent className="p-0">
                    {/* Image Container with Overlay */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className="w-full h-full"
                      >
                        <div className="w-full h-full bg-gradient-to-br opacity-20 group-hover:opacity-30 transition-opacity" />
                      </motion.div>

                      {/* Icon Overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-80 group-hover:opacity-90 transition-opacity flex items-center justify-center`}
                      >
                        <motion.div
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Icon className="w-20 h-20 text-white" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-4">
                      <h3 className="text-2xl font-bold text-brand-espresso">
                        {language === 'ar' ? story.titleAr : story.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {language === 'ar' ? story.descriptionAr : story.description}
                      </p>

                      {/* Decorative Element */}
                      <div className="pt-4">
                        <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${story.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-xl md:text-2xl italic text-brand-espresso font-light max-w-3xl mx-auto">
            {language === 'ar'
              ? '"القهوة ليست مجرد مشروب، بل تجربة تجمع الناس معاً"'
              : '"Coffee is not just a beverage, it\'s an experience that brings people together"'}
          </p>
          <p className="mt-4 text-brand-caramel font-semibold">
            {language === 'ar' ? '- فريق قهوة+' : '- The Qahwa+ Team'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
