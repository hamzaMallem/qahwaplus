'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Rating,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  TextField,
  Divider,
  Stack,
} from '@mui/material';
import {
  Close,
  Add,
  Remove,
  AddShoppingCart,
  LocalFireDepartment,
  Star,
} from '@mui/icons-material';
import { Product, ProductVariant } from '@/types/product';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';

interface ProductQuickViewProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export function ProductQuickView({ product, open, onClose }: ProductQuickViewProps) {
  const { language } = useLanguage();
  const { addToCart } = useCart();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<{
    [key: string]: string[];
  }>({});
  const [specialInstructions, setSpecialInstructions] = useState('');

  const handleCustomizationChange = (customizationId: string, optionId: string, multiSelect: boolean) => {
    setSelectedCustomizations(prev => {
      if (multiSelect) {
        const current = prev[customizationId] || [];
        const updated = current.includes(optionId)
          ? current.filter(id => id !== optionId)
          : [...current, optionId];
        return { ...prev, [customizationId]: updated };
      } else {
        return { ...prev, [customizationId]: [optionId] };
      }
    });
  };

  const calculateTotalPrice = (): number => {
    let price = selectedVariant?.price || product.basePrice;

    // Add customization prices
    Object.entries(selectedCustomizations).forEach(([customId, optionIds]) => {
      const customization = product.customizations?.find(c => c.id === customId);
      if (customization) {
        optionIds.forEach(optionId => {
          const option = customization.options.find(o => o.id === optionId);
          if (option) price += option.price;
        });
      }
    });

    return price * quantity;
  };

  const handleAddToCart = () => {
    const customizationsArray = Object.entries(selectedCustomizations).map(
      ([customizationId, optionIds]) => ({
        customizationId,
        optionIds,
      })
    );

    addToCart({
      product,
      variant: selectedVariant,
      quantity,
      customizations: customizationsArray.length > 0 ? customizationsArray : undefined,
      specialInstructions: specialInstructions || undefined,
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle sx={{ p: 0, position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: language === 'ar' ? 'auto' : 8,
            left: language === 'ar' ? 8 : 'auto',
            top: 8,
            bgcolor: 'white',
            zIndex: 1,
            '&:hover': { bgcolor: 'grey.100' },
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
          {/* Product Image */}
          <Box
            sx={{
              width: { xs: '100%', md: '50%' },
              position: 'relative',
              paddingTop: { xs: '100%', md: 0 },
              height: { md: '500px' },
            }}
          >
            <Image
              src={product.images[0] || '/images/placeholder.jpg'}
              alt={product.name[language]}
              fill
              className="object-cover"
            />

            {/* Badges */}
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                left: language === 'ar' ? 'auto' : 16,
                right: language === 'ar' ? 16 : 'auto',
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
                />
              )}
            </Box>
          </Box>

          {/* Product Details */}
          <Box sx={{ width: { xs: '100%', md: '50%' }, p: 4 }}>
            {/* Category */}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                textTransform: 'uppercase',
                fontWeight: 600,
                letterSpacing: 0.5,
                display: 'block',
                mb: 1,
              }}
            >
              {product.category}
            </Typography>

            {/* Product Name */}
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
              {product.name[language]}
            </Typography>

            {/* Rating */}
            {product.rating && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={product.rating} readOnly precision={0.1} />
                <Typography variant="body2" color="text.secondary">
                  ({product.reviewCount} {language === 'ar' ? 'تقييم' : 'reviews'})
                </Typography>
              </Box>
            )}

            {/* Description */}
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
              {product.description[language]}
            </Typography>

            <Divider sx={{ my: 3 }} />

            {/* Size Selection */}
            {product.variants && product.variants.length > 0 && (
              <FormControl component="fieldset" sx={{ mb: 3, width: '100%' }}>
                <FormLabel component="legend" sx={{ mb: 1.5, fontWeight: 600, color: 'text.primary' }}>
                  {language === 'ar' ? 'الحجم' : 'Size'}
                </FormLabel>
                <RadioGroup
                  value={selectedVariant?.id || ''}
                  onChange={(e) => {
                    const variant = product.variants?.find(v => v.id === e.target.value);
                    setSelectedVariant(variant);
                  }}
                >
                  <Stack spacing={1}>
                    {product.variants.map((variant) => (
                      <FormControlLabel
                        key={variant.id}
                        value={variant.id}
                        control={<Radio />}
                        label={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pr: 2 }}>
                            <span style={{ textTransform: 'capitalize' }}>{variant.size}</span>
                            <span style={{ fontWeight: 600 }}>
                              {language === 'ar' ? 'دينار' : 'JOD'} {variant.price.toFixed(2)}
                            </span>
                          </Box>
                        }
                        disabled={!variant.available}
                        sx={{
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 2,
                          px: 2,
                          py: 1,
                          m: 0,
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      />
                    ))}
                  </Stack>
                </RadioGroup>
              </FormControl>
            )}

            {/* Customizations */}
            {product.customizations?.map((customization) => (
              <FormControl key={customization.id} component="fieldset" sx={{ mb: 3, width: '100%' }}>
                <FormLabel component="legend" sx={{ mb: 1.5, fontWeight: 600, color: 'text.primary' }}>
                  {customization.name[language]}
                  {customization.required && (
                    <Typography component="span" color="error.main" sx={{ ml: 0.5 }}>
                      *
                    </Typography>
                  )}
                </FormLabel>

                <Stack spacing={1}>
                  {customization.options.map((option) => (
                    <FormControlLabel
                      key={option.id}
                      control={
                        customization.multiSelect ? (
                          <Checkbox
                            checked={selectedCustomizations[customization.id]?.includes(option.id) || false}
                            onChange={() =>
                              handleCustomizationChange(customization.id, option.id, true)
                            }
                          />
                        ) : (
                          <Radio
                            checked={selectedCustomizations[customization.id]?.[0] === option.id}
                            onChange={() =>
                              handleCustomizationChange(customization.id, option.id, false)
                            }
                          />
                        )
                      }
                      label={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', pr: 2 }}>
                          <span>{option.name[language]}</span>
                          {option.price > 0 && (
                            <span style={{ fontWeight: 600 }}>
                              +{language === 'ar' ? 'دينار' : 'JOD'} {option.price.toFixed(2)}
                            </span>
                          )}
                        </Box>
                      }
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        m: 0,
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    />
                  ))}
                </Stack>
              </FormControl>
            ))}

            {/* Special Instructions */}
            <TextField
              fullWidth
              multiline
              rows={2}
              label={language === 'ar' ? 'ملاحظات خاصة' : 'Special Instructions'}
              placeholder={
                language === 'ar'
                  ? 'أضف أي ملاحظات خاصة...'
                  : 'Add any special instructions...'
              }
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Divider sx={{ my: 3 }} />

            {/* Quantity & Add to Cart */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '2px solid',
                  borderColor: 'divider',
                  borderRadius: 999,
                  overflow: 'hidden',
                }}
              >
                <IconButton
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Remove />
                </IconButton>
                <Typography sx={{ px: 3, fontWeight: 600, minWidth: 40, textAlign: 'center' }}>
                  {quantity}
                </Typography>
                <IconButton onClick={() => setQuantity(quantity + 1)}>
                  <Add />
                </IconButton>
              </Box>

              <Button
                variant="contained"
                size="large"
                fullWidth
                startIcon={<AddShoppingCart />}
                onClick={handleAddToCart}
                disabled={!product.available}
                sx={{ py: 1.5 }}
              >
                {language === 'ar' ? 'أضف للسلة' : 'Add to Cart'} •{' '}
                {language === 'ar' ? 'دينار' : 'JOD'} {calculateTotalPrice().toFixed(2)}
              </Button>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
