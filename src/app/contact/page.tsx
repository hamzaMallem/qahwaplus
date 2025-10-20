'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  ArrowLeft,
  MessageCircle,
  Instagram
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { language, isRTL, t } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      title: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
      content: 'info@qahwaplus.com',
      href: 'mailto:info@qahwaplus.com'
    },
    {
      icon: Phone,
      title: language === 'ar' ? 'الهاتف' : 'Phone',
      content: '+962 7 1234 5678',
      href: 'tel:+962712345678'
    },
    {
      icon: MapPin,
      title: language === 'ar' ? 'العنوان' : 'Address',
      content: language === 'ar' ? 'شارع مكة، خالد، عمان، الأردن' : 'Mecca Street, Khalda, Amman, Jordan',
      href: 'https://maps.google.com/?q=Mecca+Street+Khalda+Amman+Jordan'
    },
    {
      icon: Clock,
      title: language === 'ar' ? 'ساعات العمل' : 'Working Hours',
      content: language === 'ar' ? 'الأحد - الخميس: 8 ص - 11 م\nالجمعة - السبت: 10 ص - 12 م' : 'Sun - Thu: 8 AM - 11 PM\nFri - Sat: 10 AM - 12 AM',
      href: null
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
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
              
              <MessageCircle className="w-16 h-16 text-qahwa-brown mx-auto" />
              <h1 className="text-4xl md:text-5xl font-bold text-qahwa-brown">
                {t('contactUs')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {language === 'ar' 
                  ? 'نود أن نسمع منك. تواصل معنا لأي استفسار أو اقتراح.'
                  : 'We\'d love to hear from you. Get in touch with us for any inquiries or suggestions.'
                }
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-qahwa-brown mb-6">
                  {language === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <info.icon className="h-5 w-5 text-qahwa-brown flex-shrink-0" />
                            <div>
                              <h3 className="font-semibold text-sm">{info.title}</h3>
                              {info.href ? (
                                <a
                                  href={info.href}
                                  className="text-sm text-muted-foreground hover:text-qahwa-brown transition-colors"
                                  target={info.href.startsWith('http') ? '_blank' : undefined}
                                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                >
                                  {info.content}
                                </a>
                              ) : (
                                <p className="text-sm text-muted-foreground whitespace-pre-line">
                                  {info.content}
                                </p>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Social Media */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="pt-6"
                >
                  <h3 className="font-semibold mb-4">{t('followUs')}</h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.instagram.com/qahwa.plus/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-qahwa-brown hover:text-qahwa-green transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href="https://wa.me/962712345678"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-qahwa-brown hover:text-qahwa-green transition-colors"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold text-qahwa-brown mb-6">
                      {language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a Message'}
                    </h2>
                    
                    {isSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 bg-green-100 border border-green-200 rounded-lg text-green-800"
                      >
                        {language === 'ar' 
                          ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.'
                          : 'Your message has been sent successfully! We\'ll get back to you soon.'
                        }
                      </motion.div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          {language === 'ar' ? 'الاسم' : 'Name'} *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                          {language === 'ar' ? 'البريد الإلكتروني' : 'Email'} *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                          {language === 'ar' ? 'الرسالة' : 'Message'} *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                        />
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-qahwa-brown hover:bg-qahwa-brown/90 text-white"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            {language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-bold text-qahwa-brown mb-4">
                {language === 'ar' ? 'اعثر علينا' : 'Find Us'}
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="overflow-hidden">
                <div className="relative h-96 bg-qahwa-beige flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-qahwa-brown/50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <a
                      href="https://maps.google.com/?q=Mecca+Street+Khalda+Amman+Jordan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-qahwa-brown text-white px-6 py-3 rounded-lg hover:bg-qahwa-brown/90 transition-colors"
                    >
                      {language === 'ar' ? 'عرض على الخريطة' : 'View on Map'}
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}