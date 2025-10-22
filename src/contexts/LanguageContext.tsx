'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isRTL: boolean;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    menu: 'Menu',
    cart: 'Cart',
    about: 'About',
    contact: 'Contact',
    settings: 'Settings',
    
    // Hero
    welcome: 'Welcome to Qahwa+',
    welcomeAr: 'مرحبًا بك في قهوة+',
    tagline: 'Experience the perfect blend of tradition and taste',
    taglineAr: 'استمتع بالمزيج المثالي من التقاليد والطعم',
    
    // Actions
    viewMenu: 'View Menu',
    addToCart: 'Add to Cart',
    orderNow: 'Order Now',
    clearCart: 'Clear Cart',
    
    // Categories
    signatures: 'Signatures',
    coldDrinks: 'Cold Drinks',
    hotDrinks: 'Hot Drinks',
    desserts: 'Desserts & Ice Cream',
    
    // Location
    locations: 'Our Locations',
    khalda: 'Khalda Branch',
    other: 'Other Branch',
    
    // Delivery
    delivery: 'Delivery Services',
    careem: 'Careem',
    talabat: 'Talabat',
    
    // Contact
    contactUs: 'Contact Us',
    followUs: 'Follow Us',
    
    // Cart
    cartEmpty: 'Your cart is empty',
    subtotal: 'Subtotal',
    total: 'Total',
    
    // Theme
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    
    // Language
    english: 'English',
    arabic: 'العربية',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    menu: 'القائمة',
    cart: 'السلة',
    about: 'من نحن',
    contact: 'اتصل بنا',
    settings: 'الإعدادات',
    
    // Hero
    welcome: 'مرحبًا بك في قهوة+',
    welcomeAr: 'Welcome to Qahwa+',
    tagline: 'استمتع بالمزيج المثالي من التقاليد والطعم',
    taglineAr: 'Experience the perfect blend of tradition and taste',
    
    // Actions
    viewMenu: 'عرض القائمة',
    addToCart: 'أضف للسلة',
    orderNow: 'اطلب الآن',
    clearCart: 'إفراغ السلة',
    
    // Categories
    signatures: 'التوقيعات',
    coldDrinks: 'مشروبات باردة',
    hotDrinks: 'مشروبات ساخنة',
    desserts: 'حلويات وآيس كريم',
    
    // Location
    locations: 'فروعنا',
    khalda: 'فرع خالد',
    other: 'فرع آخر',
    
    // Delivery
    delivery: 'خدمات التوصيل',
    careem: 'كريم',
    talabat: 'طلبات',
    
    // Contact
    contactUs: 'تواصل معنا',
    followUs: 'تابعنا',
    
    // Cart
    cartEmpty: 'سلتك فارغة',
    subtotal: 'المجموع الفرعي',
    total: 'المجموع',
    
    // Theme
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    
    // Language
    english: 'English',
    arabic: 'العربية',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useLocalStorage<Language>('qahwa-language', 'en');
  const [isRTL, setIsRTL] = useState(language === 'ar');

  useEffect(() => {
    setIsRTL(language === 'ar');
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    isRTL,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}