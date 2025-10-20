import { CartItem } from '@/contexts/CartContext';

export const menuItems: Omit<CartItem, 'quantity'>[] = [
  // Signatures
  {
    id: 1,
    name_en: "Iced Turkish Coffee",
    name_ar: "قهوة تركية مثلجة",
    price: 1.5,
    category: "Signatures",
    image: "/images/menu/iced-turkish.jpg"
  },
  {
    id: 2,
    name_en: "Red Mohito",
    name_ar: "موهيتو أحمر",
    price: 2.0,
    category: "Signatures",
    image: "/images/menu/red-mohito.jpg"
  },
  {
    id: 3,
    name_en: "Shakemisu",
    name_ar: "شاكميسو",
    price: 2.5,
    category: "Signatures",
    image: "/images/menu/shakemisu.jpg"
  },
  {
    id: 4,
    name_en: "Lotus Latte",
    name_ar: "لاتيه لوتس",
    price: 2.0,
    category: "Signatures",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 5,
    name_en: "Kunafa Latte",
    name_ar: "لاتيه كنافة",
    price: 2.0,
    category: "Signatures",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 6,
    name_en: "Qahwa+ Special",
    name_ar: "قهوة+ الخاصة",
    price: 2.5,
    category: "Signatures",
    image: "/images/menu/iced-turkish.jpg"
  },

  // Cold Drinks
  {
    id: 7,
    name_en: "Iced Americano",
    name_ar: "أمريكانو مثلج",
    price: 1.2,
    category: "Cold Drinks",
    image: "/images/menu/iced-turkish.jpg"
  },
  {
    id: 8,
    name_en: "Iced Latte",
    name_ar: "لاتيه مثلج",
    price: 1.5,
    category: "Cold Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 9,
    name_en: "Cold Brew",
    name_ar: "كولد برو",
    price: 1.8,
    category: "Cold Drinks",
    image: "/images/menu/iced-turkish.jpg"
  },
  {
    id: 10,
    name_en: "Frappuccino",
    name_ar: "فرابتشينو",
    price: 2.0,
    category: "Cold Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 11,
    name_en: "Iced Cappuccino",
    name_ar: "كابتشينو مثلج",
    price: 1.5,
    category: "Cold Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 12,
    name_en: "Fresh Lemonade",
    name_ar: "ليمونادة طازجة",
    price: 1.0,
    category: "Cold Drinks",
    image: "/images/menu/red-mohito.jpg"
  },
  {
    id: 13,
    name_en: "Iced Tea",
    name_ar: "شاي مثلج",
    price: 0.8,
    category: "Cold Drinks",
    image: "/images/menu/red-mohito.jpg"
  },

  // Hot Drinks
  {
    id: 14,
    name_en: "Turkish Coffee",
    name_ar: "قهوة تركية",
    price: 1.0,
    category: "Hot Drinks",
    image: "/images/menu/turkish-coffee.jpg"
  },
  {
    id: 15,
    name_en: "Espresso",
    name_ar: "إسبريسو",
    price: 0.8,
    category: "Hot Drinks",
    image: "/images/menu/turkish-coffee.jpg"
  },
  {
    id: 16,
    name_en: "Americano",
    name_ar: "أمريكانو",
    price: 1.0,
    category: "Hot Drinks",
    image: "/images/menu/turkish-coffee.jpg"
  },
  {
    id: 17,
    name_en: "Cappuccino",
    name_ar: "كابتشينو",
    price: 1.2,
    category: "Hot Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 18,
    name_en: "Latte",
    name_ar: "لاتيه",
    price: 1.5,
    category: "Hot Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 19,
    name_en: "Macchiato",
    name_ar: "ماكياتو",
    price: 1.5,
    category: "Hot Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 20,
    name_en: "Hot Chocolate",
    name_ar: "شوكولاتة ساخنة",
    price: 1.2,
    category: "Hot Drinks",
    image: "/images/menu/lotus-latte.jpg"
  },
  {
    id: 21,
    name_en: "Mint Tea",
    name_ar: "شاي بالنعناع",
    price: 0.8,
    category: "Hot Drinks",
    image: "/images/menu/red-mohito.jpg"
  },

  // Desserts & Ice Cream
  {
    id: 22,
    name_en: "Cheesecake",
    name_ar: "تشيز كيك",
    price: 2.5,
    category: "Desserts & Ice Cream",
    image: "/images/menu/shakemisu.jpg"
  },
  {
    id: 23,
    name_en: "Tiramisu",
    name_ar: "تياراميسو",
    price: 2.5,
    category: "Desserts & Ice Cream",
    image: "/images/menu/shakemisu.jpg"
  },
  {
    id: 24,
    name_en: "Chocolate Cake",
    name_ar: "كيك شوكولاتة",
    price: 2.0,
    category: "Desserts & Ice Cream",
    image: "/images/menu/chocolate-cake.jpg"
  },
  {
    id: 25,
    name_en: "Kunafa",
    name_ar: "كنافة",
    price: 3.0,
    category: "Desserts & Ice Cream",
    image: "/images/menu/shakemisu.jpg"
  },
  {
    id: 26,
    name_en: "Ice Cream Scoop",
    name_ar: "كرة آيس كريم",
    price: 1.0,
    category: "Desserts & Ice Cream",
    image: "/images/menu/shakemisu.jpg"
  },
  {
    id: 27,
    name_en: "Waffle",
    name_ar: "وفل",
    price: 2.5,
    category: "Desserts & Ice Cream",
    image: "/images/menu/chocolate-cake.jpg"
  },
  {
    id: 28,
    name_en: "Brownie",
    name_ar: "براوني",
    price: 1.5,
    category: "Desserts & Ice Cream",
    image: "/images/menu/chocolate-cake.jpg"
  }
];

export const categories = [
  "Signatures",
  "Cold Drinks", 
  "Hot Drinks",
  "Desserts & Ice Cream"
];

export const getMenuItemsByCategory = (category: string) => {
  return menuItems.filter(item => item.category === category);
};

export const searchMenuItems = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return menuItems.filter(item => 
    item.name_en.toLowerCase().includes(lowercaseQuery) ||
    item.name_ar.toLowerCase().includes(lowercaseQuery) ||
    item.category.toLowerCase().includes(lowercaseQuery)
  );
};