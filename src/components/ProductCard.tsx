'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  IconButton,
  Box,
  Rating,
} from '@mui/material';
import {
  AddShoppingCart,
  Favorite,
  FavoriteBorder,
  LocalFireDepartment,
  AccessTime,
} from '@mui/icons-material';
import { Product } from '@/types/product';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { ProductQuickView } from './ProductQuickView';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

    // Add with default variant if available
    const defaultVariant = product.variants?.[0];

    addToCart({
      product,
      variant: defaultVariant,
      quantity: 1,
    });
  };

  const handleQuickView = () => {
    setShowQuickView(true);
    onQuickView?.(product);
  };

  const displayPrice = product.variants
    ? product.variants[0].price
    : product.basePrice;

  const priceRange = product.variants && product.variants.length > 1
    ? `${Math.min(...product.variants.map(v => v.price)).toFixed(2)} - ${Math.max(...product.variants.map(v => v.price)).toFixed(2)}`
    : displayPrice.toFixed(2);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <Card
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            cursor: 'pointer',
            overflow: 'hidden',
            '&:hover .add-to-cart-btn': {
              opacity: 1,
              transform: 'translateY(0)',
            },
          }}
          onClick={handleQuickView}
        >
          {/* Product Image */}
          <Box sx={{ position: 'relative', paddingTop: '100%', overflow: 'hidden' }}>
            <CardMedia
              component="div"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            >
              <Image
                src={product.images[0] || '/images/placeholder.jpg'}
                alt={product.name[language]}
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </CardMedia>

            {/* Badges */}
            <Box
              sx={{
                position: 'absolute',
                top: 12,
                left: language === 'ar' ? 'auto' : 12,
                right: language === 'ar' ? 12 : 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              {product.featured && (
                <Chip
                  icon={<LocalFireDepartment />}
                  label={language === 'ar' ? 'الأكثر طلباً' : 'Popular'}
                  color="primary"
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              )}
              {!product.available && (
                <Chip
                  label={language === 'ar' ? 'غير متوفر' : 'Sold Out'}
                  color="default"
                  size="small"
                />
              )}
            </Box>

            {/* Favorite Button */}
            <IconButton
              sx={{
                position: 'absolute',
                top: 8,
                right: language === 'ar' ? 'auto' : 8,
                left: language === 'ar' ? 8 : 'auto',
                bgcolor: 'white',
                '&:hover': { bgcolor: 'white' },
              }}
              onClick={(e) => {
                e.stopPropagation();
                setIsFavorite(!isFavorite);
              }}
            >
              {isFavorite ? (
                <Favorite sx={{ color: 'primary.main' }} />
              ) : (
                <FavoriteBorder />
              )}
            </IconButton>

            {/* Quick Add Button */}
            {product.available && (
              <Box
                className="add-to-cart-btn"
                sx={{
                  position: 'absolute',
                  bottom: 12,
                  left: '50%',
                  transform: 'translateX(-50%) translateY(100%)',
                  opacity: 0,
                  transition: 'all 0.3s ease',
                  width: 'calc(100% - 24px)',
                }}
              >
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<AddShoppingCart />}
                  onClick={handleAddToCart}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: 'primary.main',
                      color: 'white',
                    },
                  }}
                >
                  {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'}
                </Button>
              </Box>
            )}
          </Box>

          {/* Product Details */}
          <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
            {/* Category */}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                fontWeight: 600,
                letterSpacing: 0.5,
                display: 'block',
                mb: 0.5,
              }}
            >
              {product.category}
            </Typography>

            {/* Product Name */}
            <Typography
              variant="h6"
              component="h3"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: '1.125rem',
                lineHeight: 1.3,
                mb: 1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {product.name[language]}
            </Typography>

            {/* Short Description */}
            {product.shortDescription && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 1.5,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  lineHeight: 1.5,
                }}
              >
                {product.shortDescription[language]}
              </Typography>
            )}

            {/* Rating & Prep Time */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
              {product.rating && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Rating value={product.rating} readOnly size="small" precision={0.1} />
                  <Typography variant="caption" color="text.secondary">
                    ({product.reviewCount})
                  </Typography>
                </Box>
              )}

              {product.preparationTime && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    {product.preparationTime} {language === 'ar' ? 'دقيقة' : 'min'}
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Price */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography
                variant="h6"
                color="primary"
                sx={{ fontWeight: 700, fontSize: '1.25rem' }}
              >
                {language === 'ar' ? 'دينار' : 'JOD'} {priceRange}
              </Typography>

              {product.variants && product.variants.length > 1 && (
                <Typography variant="caption" color="text.secondary">
                  {language === 'ar' ? 'أحجام متعددة' : 'Multiple sizes'}
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick View Dialog */}
      {showQuickView && (
        <ProductQuickView
          product={product}
          open={showQuickView}
          onClose={() => setShowQuickView(false)}
        />
      )}
    </>
  );
}
