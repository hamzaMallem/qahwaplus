// Product Catalog for Qahwa+ Store

import { Product } from '@/types/product';

export const products: Product[] = [
  // ===== COFFEE DRINKS =====
  {
    id: 'espresso-001',
    name: {
      en: 'Classic Espresso',
      ar: 'إسبريسو كلاسيكي'
    },
    description: {
      en: 'Rich, bold espresso shot made from our signature blend of premium Arabica beans. The perfect pick-me-up for true coffee lovers.',
      ar: 'جرعة إسبريسو غنية وقوية من مزيجنا المميز من حبوب الأرابيكا الفاخرة. المشروب المثالي لعشاق القهوة الحقيقيين.'
    },
    shortDescription: {
      en: 'Bold, rich espresso shot',
      ar: 'جرعة إسبريسو غنية وقوية'
    },
    category: 'coffee',
    basePrice: 2.5,
    variants: [
      { id: 'esp-single', size: 'small', price: 2.5, available: true },
      { id: 'esp-double', size: 'medium', price: 3.5, available: true }
    ],
    images: ['/images/products/espresso.jpg'],
    tags: ['espresso', 'classic', 'strong'],
    featured: true,
    available: true,
    nutritionInfo: {
      calories: 5,
      caffeine: 75
    },
    rating: 4.8,
    reviewCount: 342,
    preparationTime: 3
  },
  {
    id: 'latte-001',
    name: {
      en: 'Signature Latte',
      ar: 'لاتيه المميز'
    },
    description: {
      en: 'Smooth espresso paired with velvety steamed milk and delicate foam. Perfectly balanced and comforting.',
      ar: 'إسبريسو ناعم مع حليب مبخر كالمخمل ورغوة خفيفة. متوازن ومريح بشكل مثالي.'
    },
    shortDescription: {
      en: 'Smooth espresso with steamed milk',
      ar: 'إسبريسو ناعم مع حليب مبخر'
    },
    category: 'coffee',
    basePrice: 4.0,
    variants: [
      { id: 'latte-s', size: 'small', price: 4.0, available: true },
      { id: 'latte-m', size: 'medium', price: 4.5, available: true },
      { id: 'latte-l', size: 'large', price: 5.0, available: true }
    ],
    images: ['/images/products/latte.jpg'],
    tags: ['latte', 'milk', 'smooth'],
    featured: true,
    available: true,
    customizations: [
      {
        id: 'milk-type',
        name: { en: 'Milk Type', ar: 'نوع الحليب' },
        required: false,
        multiSelect: false,
        options: [
          { id: 'whole', name: { en: 'Whole Milk', ar: 'حليب كامل الدسم' }, price: 0 },
          { id: 'skim', name: { en: 'Skim Milk', ar: 'حليب خالي الدسم' }, price: 0 },
          { id: 'almond', name: { en: 'Almond Milk', ar: 'حليب اللوز' }, price: 0.5 },
          { id: 'oat', name: { en: 'Oat Milk', ar: 'حليب الشوفان' }, price: 0.5 }
        ]
      },
      {
        id: 'flavor-shot',
        name: { en: 'Flavor Shot', ar: 'نكهة إضافية' },
        required: false,
        multiSelect: true,
        options: [
          { id: 'vanilla', name: { en: 'Vanilla', ar: 'فانيليا' }, price: 0.5 },
          { id: 'caramel', name: { en: 'Caramel', ar: 'كراميل' }, price: 0.5 },
          { id: 'hazelnut', name: { en: 'Hazelnut', ar: 'بندق' }, price: 0.5 }
        ]
      }
    ],
    nutritionInfo: {
      calories: 190,
      caffeine: 75
    },
    rating: 4.9,
    reviewCount: 528,
    preparationTime: 5
  },
  {
    id: 'cappuccino-001',
    name: {
      en: 'Traditional Cappuccino',
      ar: 'كابتشينو تقليدي'
    },
    description: {
      en: 'Equal parts espresso, steamed milk, and milk foam. Dusted with cocoa powder for the perfect finish.',
      ar: 'أجزاء متساوية من الإسبريسو والحليب المبخر ورغوة الحليب. مزين بمسحوق الكاكاو للمسة نهائية مثالية.'
    },
    shortDescription: {
      en: 'Classic espresso with milk foam',
      ar: 'إسبريسو كلاسيكي مع رغوة الحليب'
    },
    category: 'coffee',
    basePrice: 4.0,
    variants: [
      { id: 'cap-s', size: 'small', price: 4.0, available: true },
      { id: 'cap-m', size: 'medium', price: 4.5, available: true },
      { id: 'cap-l', size: 'large', price: 5.0, available: true }
    ],
    images: ['/images/products/cappuccino.jpg'],
    tags: ['cappuccino', 'foam', 'classic'],
    featured: true,
    available: true,
    nutritionInfo: {
      calories: 120,
      caffeine: 75
    },
    rating: 4.7,
    reviewCount: 412,
    preparationTime: 5
  },
  {
    id: 'turkish-001',
    name: {
      en: 'Authentic Turkish Coffee',
      ar: 'قهوة تركية أصيلة'
    },
    description: {
      en: 'Finely ground coffee brewed to perfection in a traditional cezve. Rich, aromatic, and deeply satisfying.',
      ar: 'قهوة مطحونة ناعماً ومحضرة بإتقان في جزوة تقليدية. غنية وعطرية ومرضية بعمق.'
    },
    shortDescription: {
      en: 'Traditional Turkish brew',
      ar: 'قهوة تركية تقليدية'
    },
    category: 'coffee',
    basePrice: 3.5,
    variants: [
      { id: 'turkish-plain', size: 'small', price: 3.5, available: true },
      { id: 'turkish-cardamom', size: 'small', price: 4.0, available: true }
    ],
    images: ['/images/products/turkish-coffee.jpg'],
    tags: ['turkish', 'traditional', 'authentic'],
    featured: true,
    available: true,
    nutritionInfo: {
      calories: 10,
      caffeine: 65
    },
    rating: 4.9,
    reviewCount: 687,
    preparationTime: 8
  },
  {
    id: 'spanish-latte-001',
    name: {
      en: 'Spanish Latte',
      ar: 'لاتيه إسباني'
    },
    description: {
      en: 'Espresso with condensed milk and steamed milk. Sweet, creamy, and utterly indulgent.',
      ar: 'إسبريسو مع حليب مكثف محلى وحليب مبخر. حلو وكريمي ومدلل تماماً.'
    },
    shortDescription: {
      en: 'Sweet latte with condensed milk',
      ar: 'لاتيه حلو مع حليب مكثف'
    },
    category: 'coffee',
    basePrice: 4.5,
    variants: [
      { id: 'sp-latte-s', size: 'small', price: 4.5, available: true },
      { id: 'sp-latte-m', size: 'medium', price: 5.0, available: true },
      { id: 'sp-latte-l', size: 'large', price: 5.5, available: true }
    ],
    images: ['/images/products/spanish-latte.jpg'],
    tags: ['latte', 'sweet', 'creamy'],
    featured: false,
    available: true,
    nutritionInfo: {
      calories: 280,
      caffeine: 75
    },
    rating: 4.8,
    reviewCount: 234,
    preparationTime: 5
  },

  // ===== COLD DRINKS =====
  {
    id: 'iced-latte-001',
    name: {
      en: 'Iced Latte',
      ar: 'لاتيه مثلج'
    },
    description: {
      en: 'Chilled espresso over ice with cold milk. Refreshing and energizing.',
      ar: 'إسبريسو مبرد مع ثلج وحليب بارد. منعش ومنشط.'
    },
    shortDescription: {
      en: 'Refreshing cold latte',
      ar: 'لاتيه بارد منعش'
    },
    category: 'cold-drinks',
    basePrice: 4.5,
    variants: [
      { id: 'iced-latte-m', size: 'medium', price: 4.5, available: true },
      { id: 'iced-latte-l', size: 'large', price: 5.0, available: true }
    ],
    images: ['/images/products/iced-latte.jpg'],
    tags: ['iced', 'cold', 'latte'],
    featured: true,
    available: true,
    customizations: [
      {
        id: 'milk-type-iced',
        name: { en: 'Milk Type', ar: 'نوع الحليب' },
        required: false,
        multiSelect: false,
        options: [
          { id: 'whole', name: { en: 'Whole Milk', ar: 'حليب كامل الدسم' }, price: 0 },
          { id: 'almond', name: { en: 'Almond Milk', ar: 'حليب اللوز' }, price: 0.5 },
          { id: 'oat', name: { en: 'Oat Milk', ar: 'حليب الشوفان' }, price: 0.5 }
        ]
      }
    ],
    nutritionInfo: {
      calories: 150,
      caffeine: 75
    },
    rating: 4.6,
    reviewCount: 298,
    preparationTime: 4
  },

  // ===== DESSERTS =====
  {
    id: 'tiramisu-001',
    name: {
      en: 'Classic Tiramisu',
      ar: 'تيراميسو كلاسيكي'
    },
    description: {
      en: 'Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa. A true Italian masterpiece.',
      ar: 'طبقات من البسكويت المنقوع بالإسبريسو وكريمة الماسكاربوني، مزينة بالكاكاو. تحفة إيطالية حقيقية.'
    },
    shortDescription: {
      en: 'Italian coffee dessert',
      ar: 'حلى قهوة إيطالي'
    },
    category: 'desserts',
    basePrice: 5.5,
    images: ['/images/products/tiramisu.jpg'],
    tags: ['dessert', 'italian', 'coffee'],
    featured: true,
    available: true,
    nutritionInfo: {
      calories: 450,
      caffeine: 20,
      allergens: ['dairy', 'eggs', 'gluten']
    },
    rating: 4.9,
    reviewCount: 445,
    preparationTime: 2
  },
  {
    id: 'cheesecake-001',
    name: {
      en: 'New York Cheesecake',
      ar: 'تشيز كيك نيويورك'
    },
    description: {
      en: 'Creamy, rich cheesecake with a buttery graham cracker crust. Topped with berry compote.',
      ar: 'تشيز كيك كريمي وغني مع قاعدة بسكويت بالزبدة. مغطى بصلصة التوت.'
    },
    shortDescription: {
      en: 'Rich creamy cheesecake',
      ar: 'تشيز كيك كريمي غني'
    },
    category: 'desserts',
    basePrice: 6.0,
    images: ['/images/products/cheesecake.jpg'],
    tags: ['dessert', 'cheesecake', 'sweet'],
    featured: false,
    available: true,
    nutritionInfo: {
      calories: 520,
      allergens: ['dairy', 'eggs', 'gluten']
    },
    rating: 4.8,
    reviewCount: 312,
    preparationTime: 2
  },

  // ===== PASTRIES =====
  {
    id: 'croissant-001',
    name: {
      en: 'Butter Croissant',
      ar: 'كرواسون بالزبدة'
    },
    description: {
      en: 'Flaky, buttery croissant baked fresh daily. Perfectly golden and delicious.',
      ar: 'كرواسون مقرمش بالزبدة مخبوز طازج يومياً. ذهبي ولذيذ بشكل مثالي.'
    },
    shortDescription: {
      en: 'Freshly baked croissant',
      ar: 'كرواسون طازج'
    },
    category: 'pastries',
    basePrice: 3.0,
    images: ['/images/products/croissant.jpg'],
    tags: ['pastry', 'breakfast', 'french'],
    featured: false,
    available: true,
    nutritionInfo: {
      calories: 280,
      allergens: ['dairy', 'gluten']
    },
    rating: 4.7,
    reviewCount: 189,
    preparationTime: 1
  },

  // ===== TEA =====
  {
    id: 'mint-tea-001',
    name: {
      en: 'Fresh Mint Tea',
      ar: 'شاي النعناع الطازج'
    },
    description: {
      en: 'Refreshing Moroccan-style mint tea. Brewed with fresh mint leaves and green tea.',
      ar: 'شاي نعناع منعش على الطريقة المغربية. محضر مع أوراق النعناع الطازجة والشاي الأخضر.'
    },
    shortDescription: {
      en: 'Moroccan mint tea',
      ar: 'شاي نعناع مغربي'
    },
    category: 'tea',
    basePrice: 2.5,
    variants: [
      { id: 'mint-s', size: 'small', price: 2.5, available: true },
      { id: 'mint-m', size: 'medium', price: 3.0, available: true },
      { id: 'mint-l', size: 'large', price: 3.5, available: true }
    ],
    images: ['/images/products/mint-tea.jpg'],
    tags: ['tea', 'mint', 'refreshing'],
    featured: false,
    available: true,
    nutritionInfo: {
      calories: 25,
      caffeine: 30
    },
    rating: 4.6,
    reviewCount: 156,
    preparationTime: 5
  }
];

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured && p.available);
};

export const searchProducts = (query: string, lang: 'en' | 'ar'): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name[lang].toLowerCase().includes(lowerQuery) ||
    p.description[lang].toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};
