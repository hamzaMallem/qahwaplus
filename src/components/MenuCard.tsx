'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Plus } from 'lucide-react';
import { CartItem } from '@/contexts/CartContext';

interface MenuCardProps {
  item: Omit<CartItem, 'quantity'>;
}

export function MenuCard({ item }: MenuCardProps) {
  const { language, isRTL } = useLanguage();
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(item);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="relative h-48 w-full">
          <Image
            src={item.image}
            alt={language === 'ar' ? item.name_ar : item.name_en}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 right-2">
            <Badge 
              variant="secondary" 
              className="bg-qahwa-brown text-qahwa-beige"
            >
              {item.price} JD
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">
              {language === 'ar' ? item.name_ar : item.name_en}
            </h3>
            
            <Badge variant="outline" className="text-xs">
              {language === 'ar' ? 
                (item.category === 'Signatures' ? 'التوقيعات' :
                 item.category === 'Cold Drinks' ? 'مشروبات باردة' :
                 item.category === 'Hot Drinks' ? 'مشروبات ساخنة' :
                 item.category === 'Desserts & Ice Cream' ? 'حلويات وآيس كريم' : item.category)
                : item.category
              }
            </Badge>
            
            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-bold text-qahwa-brown">
                {item.price} JD
              </span>
              
              <Button
                onClick={handleAddToCart}
                size="sm"
                className="bg-qahwa-green hover:bg-qahwa-green/90 text-white"
              >
                <Plus className="h-4 w-4 mr-1" />
                {language === 'ar' ? 'أضف' : 'Add'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}