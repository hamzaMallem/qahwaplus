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
      <Card className="group overflow-hidden gap-0 border border-border/60 bg-card/95 p-0 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={language === 'ar' ? item.name_ar : item.name_en}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-black/0 to-black/30" />
          <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
            <Badge
              variant="secondary"
              className="rounded-full border border-border/60 bg-background/90 text-foreground shadow-sm backdrop-blur-sm"
            >
              {item.price} JD
            </Badge>
          </div>
        </div>
        
        <CardContent className="space-y-3 bg-background/90 p-5 text-foreground">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">
              {language === 'ar' ? item.name_ar : item.name_en}
            </h3>
            
            <Badge
              variant="outline"
              className="w-fit rounded-full border-border/70 px-3 py-1 text-xs text-muted-foreground"
            >
              {language === 'ar' ? 
                (item.category === 'Signatures' ? 'التوقيعات' :
                 item.category === 'Cold Drinks' ? 'مشروبات باردة' :
                 item.category === 'Hot Drinks' ? 'مشروبات ساخنة' :
                 item.category === 'Desserts & Ice Cream' ? 'حلويات وآيس كريم' : item.category)
                : item.category
              }
            </Badge>
            
            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-semibold text-primary">
                {item.price} JD
              </span>
              
              <Button
                onClick={handleAddToCart}
                size="sm"
                className="rounded-full !bg-brand-rust !text-white px-4 shadow-sm hover:!bg-brand-espresso dark:!bg-brand-caramel dark:hover:!bg-brand-rust"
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
