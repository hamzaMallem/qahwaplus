'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Ahmad',
    nameAr: 'سارة أحمد',
    role: 'Coffee Enthusiast',
    roleAr: 'عاشقة القهوة',
    rating: 5,
    text: 'The best Turkish coffee in Amman! The atmosphere is cozy and the staff is incredibly friendly. I come here every morning for my coffee fix.',
    textAr:
      'أفضل قهوة تركية في عمان! الأجواء دافئة والموظفون ودودون للغاية. آتي هنا كل صباح للحصول على جرعتي من القهوة.',
    image: '/images/testimonials/customer1.jpg',
  },
  {
    id: 2,
    name: 'Mohammed Al-Khalil',
    nameAr: 'محمد الخليل',
    role: 'Regular Customer',
    roleAr: 'عميل دائم',
    rating: 5,
    text: 'Their Lotus Latte is absolutely amazing! The quality of coffee beans and the presentation is top-notch. Highly recommended!',
    textAr:
      'لاتيه اللوتس الخاص بهم رائع حقاً! جودة حبوب القهوة والعرض في القمة. أوصي به بشدة!',
    image: '/images/testimonials/customer2.jpg',
  },
  {
    id: 3,
    name: 'Layla Hassan',
    nameAr: 'ليلى حسن',
    role: 'Food Blogger',
    roleAr: 'مدونة طعام',
    rating: 5,
    text: 'Qahwa+ has become my favorite spot for meetings and work. The wifi is great, the coffee is exceptional, and the desserts are divine!',
    textAr:
      'أصبح قهوة+ مكاني المفضل للاجتماعات والعمل. الواي فاي ممتاز، والقهوة استثنائية، والحلويات إلهية!',
    image: '/images/testimonials/customer3.jpg',
  },
  {
    id: 4,
    name: 'Kareem Nasser',
    nameAr: 'كريم ناصر',
    role: 'Business Owner',
    roleAr: 'صاحب عمل',
    rating: 5,
    text: 'I appreciate the attention to detail and quality. Every cup is perfectly crafted. The Shakemisu is a must-try!',
    textAr:
      'أقدر الاهتمام بالتفاصيل والجودة. كل كوب مصنوع بعناية فائقة. الشاكميسو يجب تجربته!',
    image: '/images/testimonials/customer4.jpg',
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const { language, isRTL } = useLanguage();

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let newIndex = prevIndex + newDirection;
      if (newIndex < 0) newIndex = testimonials.length - 1;
      if (newIndex >= testimonials.length) newIndex = 0;
      return newIndex;
    });
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-brand-cream/30 via-white to-brand-cream/50">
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
            <Star className="w-4 h-4 text-brand-rust fill-brand-rust" />
            <span className="text-sm font-semibold text-brand-rust">
              {language === 'ar' ? 'آراء عملائنا' : 'CUSTOMER REVIEWS'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-4">
            {language === 'ar' ? 'ماذا يقول عملاؤنا' : 'What Our Customers Say'}
          </h2>
          <p className="text-lg text-brand-softGray max-w-2xl mx-auto">
            {language === 'ar'
              ? 'نفخر بخدمة مجتمعنا من محبي القهوة'
              : 'We are proud to serve our community of coffee lovers'}
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-96 md:h-80 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full"
              >
                <Card className="border-none bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl">
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col items-center text-center space-y-6">
                      {/* Quote Icon */}
                      <Quote className="w-12 h-12 text-brand-rust/40" />

                      {/* Stars */}
                      <div className="flex gap-1">
                        {[...Array(currentTestimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-brandAccent-saffron text-brandAccent-saffron"
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-lg md:text-xl text-brand-charcoal leading-relaxed max-w-2xl font-medium">
                        "{language === 'ar' ? currentTestimonial.textAr : currentTestimonial.text}"
                      </p>

                      {/* Customer Info */}
                      <div className="pt-4 border-t border-brand-charcoal/10 w-full">
                        <h4 className="text-xl font-bold text-brand-charcoal">
                          {language === 'ar'
                            ? currentTestimonial.nameAr
                            : currentTestimonial.name}
                        </h4>
                        <p className="text-sm text-brand-softGray">
                          {language === 'ar'
                            ? currentTestimonial.roleAr
                            : currentTestimonial.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(-1)}
              className="rounded-full w-12 h-12 border-2 border-brand-rust hover:bg-brand-rust hover:text-white transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-brand-rust w-8'
                      : 'bg-brand-rust/30'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(1)}
              className="rounded-full w-12 h-12 border-2 border-brand-rust hover:bg-brand-rust hover:text-white transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
