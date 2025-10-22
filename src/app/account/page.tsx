'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Avatar,
  IconButton,
  Card,
  CardContent,
} from '@mui/material';
import {
  Person,
  ShoppingBag,
  LocationOn,
  Settings,
  Logout,
  Edit,
  Delete,
  LocalShipping,
  CheckCircle,
} from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { language, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth state

  // Mock user data
  const mockUser = {
    name: 'Ahmed Mohammed',
    email: 'ahmed@example.com',
    phone: '+962 7 1234 5678',
  };

  const mockOrders = [
    {
      id: 'QP12345678',
      date: '2025-05-20',
      total: 25.50,
      status: 'delivered',
      items: 3,
    },
    {
      id: 'QP12345679',
      date: '2025-05-22',
      total: 18.00,
      status: 'preparing',
      items: 2,
    },
  ];

  const mockAddresses = [
    {
      id: 1,
      label: language === 'ar' ? 'المنزل' : 'Home',
      fullName: 'Ahmed Mohammed',
      phone: '+962 7 1234 5678',
      street: 'Zahran Street',
      building: '15',
      area: 'Abdoun',
      city: 'Amman',
      isDefault: true,
    },
    {
      id: 2,
      label: language === 'ar' ? 'العمل' : 'Work',
      fullName: 'Ahmed Mohammed',
      phone: '+962 7 1234 5678',
      street: 'Mecca Street',
      building: '42',
      area: 'Um Uthaina',
      city: 'Amman',
      isDefault: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'preparing':
        return 'warning';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { en: string; ar: string }> = {
      delivered: { en: 'Delivered', ar: 'تم التوصيل' },
      preparing: { en: 'Preparing', ar: 'قيد التحضير' },
      cancelled: { en: 'Cancelled', ar: 'ملغي' },
      pending: { en: 'Pending', ar: 'قيد الانتظار' },
    };
    return labels[status]?.[language] || status;
  };

  // Login Form Component
  const LoginForm = () => (
    <Paper sx={{ p: 4, maxWidth: 500, mx: 'auto', borderRadius: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>
          <Person sx={{ fontSize: 40 }} />
        </Avatar>
        <Typography variant="h4" gutterBottom fontWeight={700}>
          {language === 'ar' ? 'مرحباً بك' : 'Welcome Back'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {language === 'ar'
            ? 'سجل دخولك للوصول إلى حسابك'
            : 'Sign in to access your account'}
        </Typography>
      </Box>

      <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          fullWidth
          label={language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
          type="email"
          placeholder="example@email.com"
        />
        <TextField
          fullWidth
          label={language === 'ar' ? 'كلمة المرور' : 'Password'}
          type="password"
        />
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => setIsLoggedIn(true)}
          sx={{ mt: 2 }}
        >
          {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
        </Button>
        <Button variant="text" size="small">
          {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
        </Button>
        <Divider sx={{ my: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {language === 'ar' ? 'أو' : 'OR'}
          </Typography>
        </Divider>
        <Button variant="outlined" size="large" fullWidth>
          {language === 'ar' ? 'إنشاء حساب جديد' : 'Create New Account'}
        </Button>
      </Box>
    </Paper>
  );

  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
        <Header />
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoginForm />
          </motion.div>
        </Container>
        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-brand-warmWhite ${isRTL ? 'rtl' : 'ltr'}`}>
      <Header />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" gutterBottom fontWeight={700}>
            {language === 'ar' ? 'حسابي' : 'My Account'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {language === 'ar'
              ? 'إدارة معلوماتك الشخصية وطلباتك'
              : 'Manage your personal information and orders'}
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 3, borderRadius: 4 }}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: 'primary.main',
                    fontSize: '2rem',
                  }}
                >
                  {mockUser.name[0]}
                </Avatar>
                <Typography variant="h6" fontWeight={600}>
                  {mockUser.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {mockUser.email}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <List>
                <ListItem
                  button
                  selected={activeTab === 0}
                  onClick={() => setActiveTab(0)}
                  sx={{ borderRadius: 2, mb: 1 }}
                >
                  <Person sx={{ mr: 2 }} />
                  <ListItemText primary={language === 'ar' ? 'الملف الشخصي' : 'Profile'} />
                </ListItem>
                <ListItem
                  button
                  selected={activeTab === 1}
                  onClick={() => setActiveTab(1)}
                  sx={{ borderRadius: 2, mb: 1 }}
                >
                  <ShoppingBag sx={{ mr: 2 }} />
                  <ListItemText primary={language === 'ar' ? 'طلباتي' : 'My Orders'} />
                </ListItem>
                <ListItem
                  button
                  selected={activeTab === 2}
                  onClick={() => setActiveTab(2)}
                  sx={{ borderRadius: 2, mb: 1 }}
                >
                  <LocationOn sx={{ mr: 2 }} />
                  <ListItemText primary={language === 'ar' ? 'العناوين' : 'Addresses'} />
                </ListItem>
                <ListItem
                  button
                  selected={activeTab === 3}
                  onClick={() => setActiveTab(3)}
                  sx={{ borderRadius: 2 }}
                >
                  <Settings sx={{ mr: 2 }} />
                  <ListItemText primary={language === 'ar' ? 'الإعدادات' : 'Settings'} />
                </ListItem>
              </List>

              <Divider sx={{ my: 2 }} />

              <Button
                variant="outlined"
                fullWidth
                startIcon={<Logout />}
                onClick={() => setIsLoggedIn(false)}
              >
                {language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
              </Button>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 4, borderRadius: 4, minHeight: 500 }}>
              {/* Profile Tab */}
              <TabPanel value={activeTab} index={0}>
                <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 3 }}>
                  {language === 'ar' ? 'معلومات الحساب' : 'Account Information'}
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      defaultValue={mockUser.name}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      defaultValue={mockUser.email}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label={language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                      defaultValue={mockUser.phone}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button variant="contained" size="large">
                      {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                    </Button>
                  </Grid>
                </Grid>
              </TabPanel>

              {/* Orders Tab */}
              <TabPanel value={activeTab} index={1}>
                <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 3 }}>
                  {language === 'ar' ? 'طلباتي' : 'My Orders'}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {mockOrders.map((order) => (
                    <Card key={order.id} variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                          <Box>
                            <Typography variant="h6" fontWeight={600}>
                              {language === 'ar' ? 'طلب رقم' : 'Order'} #{order.id}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {order.date} • {order.items} {language === 'ar' ? 'منتج' : 'items'}
                            </Typography>
                          </Box>
                          <Chip
                            label={getStatusLabel(order.status)}
                            color={getStatusColor(order.status)}
                            icon={order.status === 'delivered' ? <CheckCircle /> : <LocalShipping />}
                          />
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="h6" color="primary" fontWeight={700}>
                            {language === 'ar' ? 'دينار' : 'JOD'} {order.total.toFixed(2)}
                          </Typography>
                          <Button variant="outlined" size="small">
                            {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </TabPanel>

              {/* Addresses Tab */}
              <TabPanel value={activeTab} index={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" fontWeight={700}>
                    {language === 'ar' ? 'عناويني' : 'My Addresses'}
                  </Typography>
                  <Button variant="contained" startIcon={<LocationOn />}>
                    {language === 'ar' ? 'إضافة عنوان جديد' : 'Add New Address'}
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {mockAddresses.map((address) => (
                    <Card key={address.id} variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                            <Typography variant="h6" fontWeight={600}>
                              {address.label}
                            </Typography>
                            {address.isDefault && (
                              <Chip label={language === 'ar' ? 'افتراضي' : 'Default'} size="small" color="primary" />
                            )}
                          </Box>
                          <Box>
                            <IconButton size="small">
                              <Edit />
                            </IconButton>
                            <IconButton size="small" color="error">
                              <Delete />
                            </IconButton>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {address.fullName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {address.phone}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {address.street}, {address.building}, {address.area}, {address.city}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </TabPanel>

              {/* Settings Tab */}
              <TabPanel value={activeTab} index={3}>
                <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 3 }}>
                  {language === 'ar' ? 'الإعدادات' : 'Settings'}
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText
                      primary={language === 'ar' ? 'الإشعارات' : 'Notifications'}
                      secondary={language === 'ar' ? 'إدارة إشعارات الطلبات' : 'Manage order notifications'}
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText
                      primary={language === 'ar' ? 'الخصوصية' : 'Privacy'}
                      secondary={language === 'ar' ? 'إعدادات الخصوصية والأمان' : 'Privacy and security settings'}
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemText
                      primary={language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
                      secondary={language === 'ar' ? 'تحديث كلمة المرور الخاصة بك' : 'Update your password'}
                    />
                  </ListItem>
                </List>
              </TabPanel>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </div>
  );
}
