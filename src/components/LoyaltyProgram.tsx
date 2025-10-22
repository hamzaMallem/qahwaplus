'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Gift, Trophy, Zap, Crown, ArrowRight } from 'lucide-react';

const tiers = [
  {
    icon: Zap,
    name: 'Bronze',
    nameAr: 'برونزي',
    color: 'from-amber-700 to-amber-900',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-700',
    visits: '1-10',
    discount: '5%',
    perks: ['Birthday reward', 'Exclusive offers'],
    perksAr: ['هدية عيد ميلاد', 'عروض حصرية'],
  },
  {
    icon: Trophy,
    name: 'Silver',
    nameAr: 'فضي',
    color: 'from-gray-400 to-gray-600',
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-600',
    visits: '11-25',
    discount: '10%',
    perks: ['All Bronze perks', 'Free size upgrade', 'Monthly free drink'],
    perksAr: ['جميع مزايا البرونزي', 'ترقية مجانية للحجم', 'مشروب مجاني شهرياً'],
  },
  {
    icon: Crown,
    name: 'Gold',
    nameAr: 'ذهبي',
    color: 'from-yellow-400 to-yellow-600',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-600',
    visits: '26+',
    discount: '15%',
    perks: [
      'All Silver perks',
      'Priority service',
      'Exclusive events',
      'Double points on Fridays',
    ],
    perksAr: [
      'جميع مزايا الفضي',
      'خدمة أولوية',
      'فعاليات حصرية',
      'نقاط مضاعفة يوم الجمعة',
    ],
  },
];

export function LoyaltyProgram() {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-pistachio/5 via-transparent to-brand-saffron/5" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-brand-saffron/10 px-4 py-2 rounded-full mb-4">
            <Gift className="w-4 h-4 text-brand-saffron" />
            <span className="text-sm font-semibold text-brand-saffron">
              {language === 'ar' ? 'برنامج الولاء' : 'REWARDS PROGRAM'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-espresso mb-4">
            {language === 'ar' ? 'اكسب مع كل كوب' : 'Earn with Every Cup'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'ar'
              ? 'انضم إلى برنامج الولاء واحصل على مكافآت رائعة مع كل زيارة'
              : 'Join our loyalty program and get rewarded for every visit'}
          </p>
        </motion.div>

        {/* Tiers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto ${
            isRTL ? 'rtl' : 'ltr'
          }`}
        >
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <motion.div key={tier.name} variants={itemVariants}>
                <Card
                  className={`relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-3xl group ${
                    index === 2 ? 'md:scale-105' : ''
                  }`}
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                  />

                  <CardContent className="relative p-8 space-y-6">
                    {/* Icon */}
                    <div className={`${tier.bgColor} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 ${tier.textColor}`} />
                    </div>

                    {/* Tier Name */}
                    <div>
                      <h3 className="text-2xl font-bold text-brand-espresso mb-1">
                        {language === 'ar' ? tier.nameAr : tier.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {language === 'ar' ? 'زيارات' : 'Visits'}: {tier.visits}
                      </p>
                    </div>

                    {/* Discount Badge */}
                    <div className={`inline-block ${tier.bgColor} px-4 py-2 rounded-full`}>
                      <span className={`text-2xl font-bold ${tier.textColor}`}>
                        {tier.discount}
                      </span>
                      <span className="text-sm text-muted-foreground ml-2">
                        {language === 'ar' ? 'خصم' : 'off'}
                      </span>
                    </div>

                    {/* Perks List */}
                    <div className="space-y-3 pt-4 border-t border-brand-espresso/10">
                      {(language === 'ar' ? tier.perksAr : tier.perks).map(
                        (perk, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <div className="mt-1">
                              <div className={`w-1.5 h-1.5 rounded-full ${tier.bgColor}`} />
                            </div>
                            <p className="text-sm text-brand-espresso">
                              {perk}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-brand-pistachio hover:bg-brand-mint text-white rounded-full px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all group"
          >
            {language === 'ar' ? 'انضم الآن' : 'Join Now'}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
