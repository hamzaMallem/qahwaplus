'use client';

import { motion } from 'framer-motion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  const { language } = useLanguage();

  const getCategoryDisplayName = (category: string) => {
    if (language === 'ar') {
      switch (category) {
        case 'Signatures': return 'التوقيعات';
        case 'Cold Drinks': return 'مشروبات باردة';
        case 'Hot Drinks': return 'مشروبات ساخنة';
        case 'Desserts & Ice Cream': return 'حلويات وآيس كريم';
        default: return category;
      }
    }
    return category;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-muted">
          {categories.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="data-[state=active]:bg-qahwa-brown data-[state=active]:text-qahwa-beige"
            >
              {getCategoryDisplayName(category)}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </motion.div>
  );
}