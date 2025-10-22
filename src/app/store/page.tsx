'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Container,
  Grid,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  BottomNavigation,
  BottomNavigationAction,
  Badge,
} from '@mui/material';
import {
  Search,
  FilterList,
  GridView,
  ViewList,
  ShoppingCart,
  Home,
  Storefront,
  Person,
} from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';
import { ProductCategory } from '@/types/product';
import Link from 'next/link';

const categories: { value: ProductCategory | 'all'; label: { en: string; ar: string } }[] = [
  { value: 'all', label: { en: 'All Products', ar: 'جميع المنتجات' } },
  { value: 'coffee', label: { en: 'Coffee', ar: 'قهوة' } },
  { value: 'tea', label: { en: 'Tea', ar: 'شاي' } },
  { value: 'cold-drinks', label: { en: 'Cold Drinks', ar: 'مشروبات باردة' } },
  { value: 'hot-drinks', label: { en: 'Hot Drinks', ar: 'مشروبات ساخنة' } },
  { value: 'desserts', label: { en: 'Desserts', ar: 'حلويات' } },
  { value: 'pastries', label: { en: 'Pastries', ar: 'معجنات' } },
  { value: 'sandwiches', label: { en: 'Sandwiches', ar: 'ساندويشات' } },
];

const sortOptions = [
  { value: 'featured', label: { en: 'Featured', ar: 'مميز' } },
  { value: 'price-low', label: { en: 'Price: Low to High', ar: 'السعر: من الأقل للأعلى' } },
  { value: 'price-high', label: { en: 'Price: High to Low', ar: 'السعر: من الأعلى للأقل' } },
  { value: 'rating', label: { en: 'Top Rated', ar: 'الأعلى تقييماً' } },
  { value: 'name', label: { en: 'Name A-Z', ar: 'الاسم أ-ي' } },
];

export default function StorePage() {
  const { language, isRTL } = useLanguage();
  const { totalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState('featured');
  const [bottomNavValue, setBottomNavValue] = useState('store');

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name[language].toLowerCase().includes(query) ||
          p.description[language].toLowerCase().includes(query) ||
          p.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'name':
        filtered.sort((a, b) => a.name[language].localeCompare(b.name[language]));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
    }

    return filtered;
  }, [products, selectedCategory, searchQuery, sortBy, language]);

  return (
    <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header />

      <main>
        {/* Hero Section */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #C76946 0%, #D4825D 100%)',
            color: 'white',
            py: { xs: 8, md: 12 },
            mb: 6,
          }}
        >
          <Container maxWidth="lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="h2"
                align="center"
                gutterBottom
                sx={{ fontWeight: 700, fontSize: { xs: '2.5rem', md: '3.5rem' } }}
              >
                {language === 'ar' ? 'متجرنا' : 'Our Store'}
              </Typography>
              <Typography
                variant="h6"
                align="center"
                sx={{ maxWidth: 600, mx: 'auto', opacity: 0.95, fontWeight: 400 }}
              >
                {language === 'ar'
                  ? 'اكتشف مجموعتنا المتنوعة من القهوة المختصة والمشروبات والحلويات اللذيذة'
                  : 'Discover our diverse collection of specialty coffee, drinks, and delicious treats'}
              </Typography>
            </motion.div>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ mb: 10 }}>
          {/* Search and Filters */}
          <Box sx={{ mb: 4 }}>
            {/* Search Bar */}
            <TextField
              fullWidth
              placeholder={
                language === 'ar' ? 'ابحث عن منتجاتك المفضلة...' : 'Search for your favorites...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 3 }}
            />

            {/* Category Tabs */}
            <Box sx={{ mb: 3, overflowX: 'auto' }}>
              <Tabs
                value={selectedCategory}
                onChange={(_, value) => setSelectedCategory(value)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  '& .MuiTabs-indicator': {
                    height: 3,
                    borderRadius: 1.5,
                  },
                }}
              >
                {categories.map((cat) => (
                  <Tab
                    key={cat.value}
                    value={cat.value}
                    label={cat.label[language]}
                    sx={{ fontWeight: 600, fontSize: '1rem' }}
                  />
                ))}
              </Tabs>
            </Box>

            {/* Sort and Filter Controls */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
              }}
            >
              <Typography variant="body1" color="text.secondary">
                {filteredProducts.length} {language === 'ar' ? 'منتج' : 'products'}
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <FormControl size="small" sx={{ minWidth: 200 }}>
                  <InputLabel>{language === 'ar' ? 'ترتيب حسب' : 'Sort by'}</InputLabel>
                  <Select
                    value={sortBy}
                    label={language === 'ar' ? 'ترتيب حسب' : 'Sort by'}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    {sortOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label[language]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <Grid container spacing={3}>
              {filteredProducts.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box
              sx={{
                textAlign: 'center',
                py: 10,
              }}
            >
              <Typography variant="h5" gutterBottom color="text.secondary">
                {language === 'ar' ? 'لا توجد منتجات' : 'No products found'}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {language === 'ar'
                  ? 'جرب البحث بكلمات مختلفة أو اختر فئة أخرى'
                  : 'Try searching with different keywords or select another category'}
              </Typography>
            </Box>
          )}
        </Container>
      </main>

      <Footer />

      {/* Mobile Bottom Navigation */}
      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
        <BottomNavigation
          value={bottomNavValue}
          onChange={(_, newValue) => setBottomNavValue(newValue)}
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            boxShadow: '0 -4px 16px rgba(0,0,0,0.1)',
          }}
        >
          <BottomNavigationAction
            label={language === 'ar' ? 'الرئيسية' : 'Home'}
            value="home"
            icon={<Home />}
            component={Link}
            href="/"
          />
          <BottomNavigationAction
            label={language === 'ar' ? 'المتجر' : 'Store'}
            value="store"
            icon={<Storefront />}
          />
          <BottomNavigationAction
            label={language === 'ar' ? 'السلة' : 'Cart'}
            value="cart"
            icon={
              <Badge badgeContent={totalItems} color="primary">
                <ShoppingCart />
              </Badge>
            }
            component={Link}
            href="/cart"
          />
          <BottomNavigationAction
            label={language === 'ar' ? 'الحساب' : 'Account'}
            value="account"
            icon={<Person />}
            component={Link}
            href="/account"
          />
        </BottomNavigation>
      </Box>

      {/* Add spacing for mobile bottom nav */}
      <Box sx={{ height: { xs: 56, md: 0 } }} />
    </div>
  );
}
