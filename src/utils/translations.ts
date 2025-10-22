// Comprehensive bilingual translations for Qahwa+ Store

export type Language = 'en' | 'ar';

export const translations = {
  // Navigation
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    menu: { en: 'Menu', ar: 'القائمة' },
    store: { en: 'Store', ar: 'المتجر' },
    about: { en: 'About', ar: 'من نحن' },
    contact: { en: 'Contact', ar: 'تواصل معنا' },
    cart: { en: 'Cart', ar: 'السلة' },
    account: { en: 'Account', ar: 'الحساب' },
  },

  // Homepage
  home: {
    hero: {
      title: { en: 'Where Coffee Meets Authenticity', ar: 'حيث تلتقي القهوة بالأصالة' },
      subtitle: {
        en: 'Specialty Coffee • Warm Atmosphere • Unforgettable Moments',
        ar: 'قهوة مختصة • أجواء دافئة • لحظات لا تُنسى'
      },
      exploreMenu: { en: 'Explore Menu', ar: 'استكشف القائمة' },
      orderNow: { en: 'Order Now', ar: 'اطلب الآن' },
      findUs: { en: 'Find Us', ar: 'موقعنا' },
    },
    stats: {
      happyCustomers: { en: 'Happy Customers', ar: 'عملاء سعداء' },
      perfectRating: { en: 'Perfect Rating', ar: 'تقييم متميز' },
      dailyService: { en: 'Daily Service', ar: 'نخدمك يومياً' },
      premiumQuality: { en: 'Premium Quality', ar: 'جودة فائقة' },
    },
    featured: {
      title: { en: 'Featured Products', ar: 'المنتجات المميزة' },
      subtitle: {
        en: 'Handpicked favorites from our menu',
        ar: 'أفضل ما في قائمتنا خصيصاً لك'
      },
      viewAll: { en: 'View All Products', ar: 'عرض جميع المنتجات' },
    },
  },

  // Product
  product: {
    addToCart: { en: 'Add to Cart', ar: 'أضف للسلة' },
    viewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
    outOfStock: { en: 'Out of Stock', ar: 'غير متوفر' },
    popular: { en: 'Popular', ar: 'الأكثر طلباً' },
    new: { en: 'New', ar: 'جديد' },
    size: { en: 'Size', ar: 'الحجم' },
    small: { en: 'Small', ar: 'صغير' },
    medium: { en: 'Medium', ar: 'وسط' },
    large: { en: 'Large', ar: 'كبير' },
    customizations: { en: 'Customizations', ar: 'الإضافات' },
    specialInstructions: { en: 'Special Instructions', ar: 'ملاحظات خاصة' },
    quantity: { en: 'Quantity', ar: 'الكمية' },
    reviews: { en: 'reviews', ar: 'تقييم' },
    prepTime: { en: 'min', ar: 'دقيقة' },
  },

  // Cart
  cart: {
    title: { en: 'Shopping Cart', ar: 'سلة التسوق' },
    empty: { en: 'Your cart is empty', ar: 'سلتك فارغة' },
    emptyMessage: {
      en: 'Add some amazing products to get started',
      ar: 'أضف بعض المنتجات الرائعة للبدء'
    },
    subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
    tax: { en: 'Tax', ar: 'الضريبة' },
    delivery: { en: 'Delivery', ar: 'التوصيل' },
    discount: { en: 'Discount', ar: 'الخصم' },
    total: { en: 'Total', ar: 'الإجمالي' },
    checkout: { en: 'Proceed to Checkout', ar: 'إتمام الطلب' },
    continueShopping: { en: 'Continue Shopping', ar: 'مواصلة التسوق' },
    remove: { en: 'Remove', ar: 'حذف' },
    update: { en: 'Update', ar: 'تحديث' },
    promoCode: { en: 'Promo Code', ar: 'كود الخصم' },
    apply: { en: 'Apply', ar: 'تطبيق' },
    freeDelivery: { en: 'Free', ar: 'مجاناً' },
    freeDeliveryNote: {
      en: 'Free delivery on orders over JOD 20',
      ar: 'توصيل مجاني للطلبات فوق ٢٠ دينار'
    },
  },

  // Checkout
  checkout: {
    title: { en: 'Checkout', ar: 'إتمام الطلب' },
    delivery: { en: 'Delivery', ar: 'التوصيل' },
    payment: { en: 'Payment', ar: 'الدفع' },
    confirmation: { en: 'Confirmation', ar: 'التأكيد' },
    deliveryMethod: { en: 'Delivery Method', ar: 'طريقة الاستلام' },
    deliveryOption: { en: 'Delivery', ar: 'التوصيل' },
    pickupOption: { en: 'Pickup', ar: 'الاستلام من الفرع' },
    deliveryAddress: { en: 'Delivery Address', ar: 'عنوان التوصيل' },
    fullName: { en: 'Full Name', ar: 'الاسم الكامل' },
    phone: { en: 'Phone Number', ar: 'رقم الهاتف' },
    street: { en: 'Street', ar: 'الشارع' },
    building: { en: 'Building', ar: 'رقم البناية' },
    floor: { en: 'Floor', ar: 'الطابق' },
    area: { en: 'Area', ar: 'المنطقة' },
    city: { en: 'City', ar: 'المدينة' },
    landmark: { en: 'Landmark', ar: 'معلم قريب' },
    paymentMethod: { en: 'Payment Method', ar: 'طريقة الدفع' },
    cash: { en: 'Cash on Delivery', ar: 'الدفع نقداً' },
    card: { en: 'Credit/Debit Card', ar: 'بطاقة ائتمان/مدى' },
    notes: { en: 'Additional Notes', ar: 'ملاحظات إضافية' },
    placeOrder: { en: 'Place Order', ar: 'تأكيد الطلب' },
    orderConfirmed: { en: 'Order Confirmed!', ar: 'تم تأكيد طلبك!' },
    orderNumber: { en: 'Order Number', ar: 'رقم الطلب' },
    thankYou: {
      en: 'Thank you for your order! We will contact you soon.',
      ar: 'شكراً لطلبك! سنتواصل معك قريباً.'
    },
    back: { en: 'Back', ar: 'السابق' },
    next: { en: 'Next', ar: 'التالي' },
  },

  // Store
  store: {
    title: { en: 'Our Store', ar: 'متجرنا' },
    subtitle: {
      en: 'Discover our diverse collection of specialty coffee, drinks, and delicious treats',
      ar: 'اكتشف مجموعتنا المتنوعة من القهوة المختصة والمشروبات والحلويات اللذيذة'
    },
    searchPlaceholder: { en: 'Search for your favorites...', ar: 'ابحث عن منتجاتك المفضلة...' },
    sortBy: { en: 'Sort by', ar: 'ترتيب حسب' },
    filterBy: { en: 'Filter by', ar: 'تصفية حسب' },
    products: { en: 'products', ar: 'منتج' },
    noProducts: { en: 'No products found', ar: 'لا توجد منتجات' },
    tryDifferent: {
      en: 'Try searching with different keywords or select another category',
      ar: 'جرب البحث بكلمات مختلفة أو اختر فئة أخرى'
    },
  },

  // Categories
  categories: {
    all: { en: 'All Products', ar: 'جميع المنتجات' },
    coffee: { en: 'Coffee', ar: 'قهوة' },
    tea: { en: 'Tea', ar: 'شاي' },
    coldDrinks: { en: 'Cold Drinks', ar: 'مشروبات باردة' },
    hotDrinks: { en: 'Hot Drinks', ar: 'مشروبات ساخنة' },
    desserts: { en: 'Desserts', ar: 'حلويات' },
    pastries: { en: 'Pastries', ar: 'معجنات' },
    sandwiches: { en: 'Sandwiches', ar: 'ساندويشات' },
    merchandise: { en: 'Merchandise', ar: 'منتجات' },
  },

  // Sort options
  sort: {
    featured: { en: 'Featured', ar: 'مميز' },
    priceLow: { en: 'Price: Low to High', ar: 'السعر: من الأقل للأعلى' },
    priceHigh: { en: 'Price: High to Low', ar: 'السعر: من الأعلى للأقل' },
    rating: { en: 'Top Rated', ar: 'الأعلى تقييماً' },
    name: { en: 'Name A-Z', ar: 'الاسم أ-ي' },
  },

  // Common
  common: {
    jod: { en: 'JOD', ar: 'دينار' },
    loading: { en: 'Loading...', ar: 'جاري التحميل...' },
    error: { en: 'Error', ar: 'خطأ' },
    success: { en: 'Success', ar: 'نجح' },
    confirm: { en: 'Confirm', ar: 'تأكيد' },
    cancel: { en: 'Cancel', ar: 'إلغاء' },
    save: { en: 'Save', ar: 'حفظ' },
    edit: { en: 'Edit', ar: 'تعديل' },
    delete: { en: 'Delete', ar: 'حذف' },
    close: { en: 'Close', ar: 'إغلاق' },
    viewMore: { en: 'View More', ar: 'عرض المزيد' },
    learnMore: { en: 'Learn More', ar: 'معرفة المزيد' },
    backToHome: { en: 'Back to Home', ar: 'العودة للرئيسية' },
  },

  // Footer
  footer: {
    followUs: { en: 'Follow Us', ar: 'تابعنا' },
    contactUs: { en: 'Contact Us', ar: 'تواصل معنا' },
    quickLinks: { en: 'Quick Links', ar: 'روابط سريعة' },
    openingHours: { en: 'Opening Hours', ar: 'ساعات العمل' },
    daily: { en: 'Daily: 7 AM - 12 AM', ar: 'يومياً: ٧ صباحاً - ١٢ منتصف الليل' },
    rights: { en: 'All rights reserved', ar: 'جميع الحقوق محفوظة' },
  },

  // Account
  account: {
    title: { en: 'My Account', ar: 'حسابي' },
    profile: { en: 'Profile', ar: 'الملف الشخصي' },
    orders: { en: 'My Orders', ar: 'طلباتي' },
    addresses: { en: 'Addresses', ar: 'العناوين' },
    favorites: { en: 'Favorites', ar: 'المفضلة' },
    settings: { en: 'Settings', ar: 'الإعدادات' },
    logout: { en: 'Logout', ar: 'تسجيل الخروج' },
    login: { en: 'Login', ar: 'تسجيل الدخول' },
    register: { en: 'Register', ar: 'إنشاء حساب' },
  },
};

// Helper function to get translation
export function t(key: string, lang: Language = 'en'): string {
  const keys = key.split('.');
  let value: any = translations;

  for (const k of keys) {
    value = value?.[k];
    if (!value) return key; // Return key if translation not found
  }

  return value[lang] || value.en || key;
}

// Helper to get bilingual object
export function getBilingual(enText: string, arText: string) {
  return { en: enText, ar: arText };
}
