'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Container,
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  Paper,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  LocalShipping,
  CreditCard,
  CheckCircle,
  ArrowBack,
  ArrowForward,
  ShoppingBag,
} from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { DeliveryMethod, PaymentMethod, Address } from '@/types/order';
import Image from 'next/image';

const steps = {
  en: ['Delivery', 'Payment', 'Confirmation'],
  ar: ['التوصيل', 'الدفع', 'التأكيد'],
};

export default function CheckoutPage() {
  const router = useRouter();
  const { language, isRTL } = useLanguage();
  const { cart, items, clearCart } = useCart();
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  // Delivery information
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState<Address>({
    fullName: '',
    phone: '',
    street: '',
    building: '',
    area: '',
    city: 'Amman',
  });

  // Payment information
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [notes, setNotes] = useState('');

  // Order confirmation
  const [orderNumber, setOrderNumber] = useState('');

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate delivery info
      if (deliveryMethod === 'delivery') {
        if (!deliveryAddress.fullName || !deliveryAddress.phone || !deliveryAddress.street) {
          alert(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
          return;
        }
      }
    }

    if (activeStep === steps[language].length - 1) {
      // Submit order
      handleSubmitOrder();
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmitOrder = async () => {
    setIsProcessing(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate order number
    const orderNum = `QP${Date.now().toString().slice(-8)}`;
    setOrderNumber(orderNum);

    // Clear cart
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      setActiveStep((prevStep) => prevStep + 1);
    }, 1000);
  };

  if (items.length === 0 && activeStep < steps[language].length) {
    return (
      <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
        <Header />
        <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
          <ShoppingBag sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            {language === 'ar' ? 'سلتك فارغة' : 'Your cart is empty'}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            {language === 'ar'
              ? 'أضف بعض المنتجات الرائعة إلى سلتك لبدء الطلب'
              : 'Add some amazing products to your cart to get started'}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => router.push('/store')}
          >
            {language === 'ar' ? 'تصفح المتجر' : 'Browse Store'}
          </Button>
        </Container>
        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Progress Stepper */}
        <Paper sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps[language].map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        <Grid container spacing={4}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              {activeStep === 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                    {language === 'ar' ? 'معلومات التوصيل' : 'Delivery Information'}
                  </Typography>

                  <FormControl component="fieldset" sx={{ mb: 4 }}>
                    <FormLabel component="legend" sx={{ mb: 2, fontWeight: 600 }}>
                      {language === 'ar' ? 'طريقة الاستلام' : 'Delivery Method'}
                    </FormLabel>
                    <RadioGroup
                      value={deliveryMethod}
                      onChange={(e) => setDeliveryMethod(e.target.value as DeliveryMethod)}
                    >
                      <FormControlLabel
                        value="delivery"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography variant="body1" fontWeight={600}>
                              {language === 'ar' ? 'التوصيل' : 'Delivery'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {language === 'ar'
                                ? `رسوم التوصيل: ${cart.deliveryFee} دينار`
                                : `Delivery fee: JOD ${cart.deliveryFee.toFixed(2)}`}
                            </Typography>
                          </Box>
                        }
                      />
                      <FormControlLabel
                        value="pickup"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography variant="body1" fontWeight={600}>
                              {language === 'ar' ? 'الاستلام من الفرع' : 'Pickup'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {language === 'ar' ? 'بدون رسوم' : 'No fees'}
                            </Typography>
                          </Box>
                        }
                      />
                    </RadioGroup>
                  </FormControl>

                  {deliveryMethod === 'delivery' && (
                    <Box sx={{ mt: 3 }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                        {language === 'ar' ? 'عنوان التوصيل' : 'Delivery Address'}
                      </Typography>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                            value={deliveryAddress.fullName}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, fullName: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                            value={deliveryAddress.phone}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, phone: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'الشارع' : 'Street'}
                            value={deliveryAddress.street}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, street: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'رقم البناية' : 'Building'}
                            value={deliveryAddress.building}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, building: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label={language === 'ar' ? 'الطابق' : 'Floor'}
                            value={deliveryAddress.floor || ''}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, floor: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'المنطقة' : 'Area'}
                            value={deliveryAddress.area}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, area: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            required
                            fullWidth
                            label={language === 'ar' ? 'المدينة' : 'City'}
                            value={deliveryAddress.city}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, city: e.target.value })
                            }
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            multiline
                            rows={2}
                            label={language === 'ar' ? 'معلم قريب' : 'Landmark'}
                            value={deliveryAddress.landmark || ''}
                            onChange={(e) =>
                              setDeliveryAddress({ ...deliveryAddress, landmark: e.target.value })
                            }
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  )}

                  {deliveryMethod === 'pickup' && (
                    <Alert severity="info" sx={{ mt: 3 }}>
                      {language === 'ar'
                        ? 'سيكون طلبك جاهزاً للاستلام من فرعنا في عمان خلال 20-30 دقيقة'
                        : 'Your order will be ready for pickup from our Amman branch in 20-30 minutes'}
                    </Alert>
                  )}
                </motion.div>
              )}

              {activeStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                    {language === 'ar' ? 'طريقة الدفع' : 'Payment Method'}
                  </Typography>

                  <FormControl component="fieldset" sx={{ mb: 4, width: '100%' }}>
                    <RadioGroup
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    >
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 2,
                            cursor: 'pointer',
                            border: '2px solid',
                            borderColor: paymentMethod === 'cash' ? 'primary.main' : 'divider',
                            '&:hover': { borderColor: 'primary.main' },
                          }}
                          onClick={() => setPaymentMethod('cash')}
                        >
                          <FormControlLabel
                            value="cash"
                            control={<Radio />}
                            label={
                              <Box>
                                <Typography variant="body1" fontWeight={600}>
                                  {language === 'ar' ? 'الدفع نقداً' : 'Cash on Delivery'}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {language === 'ar'
                                    ? 'ادفع عند استلام طلبك'
                                    : 'Pay when you receive your order'}
                                </Typography>
                              </Box>
                            }
                          />
                        </Paper>

                        <Paper
                          variant="outlined"
                          sx={{
                            p: 2,
                            cursor: 'pointer',
                            border: '2px solid',
                            borderColor: paymentMethod === 'card' ? 'primary.main' : 'divider',
                            '&:hover': { borderColor: 'primary.main' },
                          }}
                          onClick={() => setPaymentMethod('card')}
                        >
                          <FormControlLabel
                            value="card"
                            control={<Radio />}
                            label={
                              <Box>
                                <Typography variant="body1" fontWeight={600}>
                                  {language === 'ar' ? 'بطاقة ائتمان/مدى' : 'Credit/Debit Card'}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {language === 'ar' ? 'قريباً' : 'Coming soon'}
                                </Typography>
                              </Box>
                            }
                            disabled
                          />
                        </Paper>
                      </Box>
                    </RadioGroup>
                  </FormControl>

                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label={language === 'ar' ? 'ملاحظات إضافية' : 'Additional Notes'}
                    placeholder={
                      language === 'ar'
                        ? 'أي ملاحظات خاصة بطلبك...'
                        : 'Any special notes for your order...'
                    }
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </motion.div>
              )}

              {activeStep === 2 && !isProcessing && orderNumber && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                      {language === 'ar' ? 'تم تأكيد طلبك!' : 'Order Confirmed!'}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                      {language === 'ar' ? 'رقم الطلب:' : 'Order Number:'}{' '}
                      <strong>{orderNumber}</strong>
                    </Typography>

                    <Alert severity="success" sx={{ mb: 4 }}>
                      {language === 'ar'
                        ? 'شكراً لطلبك! سنتواصل معك قريباً لتأكيد التفاصيل.'
                        : 'Thank you for your order! We will contact you soon to confirm the details.'}
                    </Alert>

                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                      <Button variant="outlined" onClick={() => router.push('/')}>
                        {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
                      </Button>
                      <Button variant="contained" onClick={() => router.push('/store')}>
                        {language === 'ar' ? 'مواصلة التسوق' : 'Continue Shopping'}
                      </Button>
                    </Box>
                  </Box>
                </motion.div>
              )}

              {isProcessing && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <CircularProgress size={60} sx={{ mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    {language === 'ar' ? 'جاري معالجة طلبك...' : 'Processing your order...'}
                  </Typography>
                </Box>
              )}

              {/* Navigation Buttons */}
              {activeStep < steps[language].length && !isProcessing && !orderNumber && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    startIcon={<ArrowBack />}
                  >
                    {language === 'ar' ? 'السابق' : 'Back'}
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    endIcon={activeStep === steps[language].length - 1 ? <CheckCircle /> : <ArrowForward />}
                  >
                    {activeStep === steps[language].length - 1
                      ? language === 'ar'
                        ? 'تأكيد الطلب'
                        : 'Confirm Order'
                      : language === 'ar'
                      ? 'التالي'
                      : 'Next'}
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 4, position: 'sticky', top: 24 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                {language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
              </Typography>

              <List sx={{ mb: 2 }}>
                {items.map((item, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar
                        variant="rounded"
                        sx={{ width: 50, height: 50 }}
                        src={item.product.images[0]}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight={600}>
                          {item.product.name[language]}
                        </Typography>
                      }
                      secondary={`${language === 'ar' ? 'الكمية:' : 'Qty:'} ${item.quantity}`}
                    />
                    <Typography variant="body2" fontWeight={600}>
                      {language === 'ar' ? 'دينار' : 'JOD'}{' '}
                      {((item.selectedVariant?.price || item.product.basePrice) * item.quantity).toFixed(2)}
                    </Typography>
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    {language === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {language === 'ar' ? 'دينار' : 'JOD'} {cart.subtotal.toFixed(2)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    {language === 'ar' ? 'الضريبة' : 'Tax'}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {language === 'ar' ? 'دينار' : 'JOD'} {cart.tax.toFixed(2)}
                  </Typography>
                </Box>

                {deliveryMethod === 'delivery' && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      {language === 'ar' ? 'رسوم التوصيل' : 'Delivery Fee'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {cart.deliveryFee === 0
                        ? language === 'ar'
                          ? 'مجاناً'
                          : 'Free'
                        : `${language === 'ar' ? 'دينار' : 'JOD'} ${cart.deliveryFee.toFixed(2)}`}
                    </Typography>
                  </Box>
                )}

                {cart.discount > 0 && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="success.main">
                      {language === 'ar' ? 'الخصم' : 'Discount'}
                    </Typography>
                    <Typography variant="body2" fontWeight={600} color="success.main">
                      -{language === 'ar' ? 'دينار' : 'JOD'} {cart.discount.toFixed(2)}
                    </Typography>
                  </Box>
                )}

                <Divider />

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight={700}>
                    {language === 'ar' ? 'الإجمالي' : 'Total'}
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="primary">
                    {language === 'ar' ? 'دينار' : 'JOD'} {cart.total.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </div>
  );
}
