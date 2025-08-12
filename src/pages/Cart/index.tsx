import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  TextField,
  Divider,
  Chip,
  useTheme,
  useMediaQuery,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
  ShoppingCart as CartIcon,
  LocalShipping as ShippingIcon,
  Payment as PaymentIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      quantity: 1,
      discount: 25,
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      quantity: 2,
      discount: 20,
    },
    {
      id: 3,
      name: 'Organic Cotton T-Shirt',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      quantity: 3,
      discount: 25,
    },
  ]);

  const [couponCode, setCouponCode] = useState('');
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    setSnackbarMessage('Item removed from cart');
    setShowSnackbar(true);
  };

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'save20') {
      setSnackbarMessage('Coupon applied! 20% discount added');
      setShowSnackbar(true);
      setCouponCode('');
    } else {
      setSnackbarMessage('Invalid coupon code');
      setShowSnackbar(true);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = cartItems.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    setSnackbarMessage('Redirecting to checkout...');
    setShowSnackbar(true);
    // In a real app, this would redirect to a checkout page
    setTimeout(() => {
      navigate('/products');
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'background.default',
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ textAlign: 'center' }}>
            <CartIcon
              sx={{
                fontSize: 120,
                color: 'primary.main',
                mb: 3,
                opacity: 0.5,
              }}
            />
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Looks like you haven't added any items to your cart yet
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/products')}
              sx={{
                background: 'linear-gradient(45deg, #6366f1 0%, #8b5cf6 100%)',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(45deg, #4f46e5 0%, #7c3aed 100%)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Start Shopping
              <ArrowIcon sx={{ ml: 1 }} />
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
            Shopping Cart
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Cart Items */}
          <Grid size={{ xs: 12, lg: 8 }} component="div">
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {cartItems.map((item, index) => (
                  <Box key={item.id}>
                    <Grid container spacing={3} alignItems="center">
                      {/* Product Image */}
                      <Grid size={{ xs: 12, sm: 3 }} component="div">
                        <CardMedia
                          component="img"
                          height="120"
                          image={item.image}
                          alt={item.name}
                          sx={{
                            borderRadius: 2,
                            objectFit: 'cover',
                          }}
                        />
                      </Grid>

                      {/* Product Info */}
                      <Grid size={{ xs: 12, sm: 4 }} component="div">
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                          {item.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                            ${item.price}
                          </Typography>
                          {item.originalPrice > item.price && (
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ textDecoration: 'line-through' }}
                            >
                              ${item.originalPrice}
                            </Typography>
                          )}
                        </Box>
                        {item.discount > 0 && (
                          <Chip
                            label={`-${item.discount}% OFF`}
                            size="small"
                            sx={{
                              backgroundColor: '#10b981',
                              color: 'white',
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Grid>

                      {/* Quantity Controls */}
                      <Grid size={{ xs: 12, sm: 3 }} component="div">
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 2,
                            width: 'fit-content',
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            sx={{ borderRadius: 0 }}
                          >
                            <RemoveIcon />
                          </IconButton>
                          <TextField
                            value={item.quantity}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              if (!isNaN(value) && value > 0) {
                                updateQuantity(item.id, value);
                              }
                            }}
                            sx={{
                              width: 60,
                              '& .MuiOutlinedInput-root': {
                                border: 'none',
                                '& fieldset': { border: 'none' },
                              },
                            }}
                            inputProps={{
                              style: { textAlign: 'center' },
                            }}
                          />
                          <IconButton
                            size="small"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            sx={{ borderRadius: 0 }}
                          >
                            <AddIcon />
                          </IconButton>
                        </Box>
                      </Grid>

                      {/* Price and Actions */}
                      <Grid size={{ xs: 12, sm: 2 }} component="div">
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h6" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                          <IconButton
                            color="error"
                            onClick={() => removeItem(item.id)}
                            sx={{
                              backgroundColor: 'rgba(239, 68, 68, 0.1)',
                              '&:hover': {
                                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                              },
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </Grid>
                    </Grid>
                    {index < cartItems.length - 1 && (
                      <Divider sx={{ my: 3 }} />
                    )}
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* Order Summary */}
                <Grid size={{ xs: 12, lg: 4 }} component="div">
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                position: 'sticky',
                top: 100,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                  Order Summary
                </Typography>

                {/* Coupon Code */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                    Coupon Code
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                      fullWidth
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      size="small"
                    />
                    <Button
                      variant="outlined"
                      onClick={applyCoupon}
                      sx={{ whiteSpace: 'nowrap' }}
                    >
                      Apply
                    </Button>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    Try: SAVE20
                  </Typography>
                </Box>

                {/* Price Breakdown */}
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Subtotal</Typography>
                    <Typography variant="body2">${subtotal.toFixed(2)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Discount</Typography>
                    <Typography variant="body2" color="success.main">
                      -${discount.toFixed(2)}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Shipping</Typography>
                    <Typography variant="body2">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2">Tax</Typography>
                    <Typography variant="body2">${tax.toFixed(2)}</Typography>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Total
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
                      ${total.toFixed(2)}
                    </Typography>
                  </Box>
                </Box>

                {/* Checkout Button */}
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleCheckout}
                  sx={{
                    background: 'linear-gradient(45deg, #6366f1 0%, #8b5cf6 100%)',
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(45deg, #4f46e5 0%, #7c3aed 100%)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Proceed to Checkout
                  <ArrowIcon sx={{ ml: 1 }} />
                </Button>

                {/* Continue Shopping */}
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/products')}
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={showSnackbar}
        autoHideDuration={3000}
        onClose={() => setShowSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowSnackbar(false)}
          severity="success"
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Cart;
