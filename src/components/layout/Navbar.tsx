import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useTheme,
  useMediaQuery,
  Avatar,
  Badge,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  ShoppingCart as CartIcon,
  Person as PersonIcon,
  Store as StoreIcon,
  Close as CloseIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Products', icon: <StoreIcon />, path: '/products' },
    { text: 'Cart', icon: <CartIcon />, path: '/cart' },
  ];

  const drawer = (
    <Box sx={{ width: { xs: '100vw', sm: 280 }, pt: 2 }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        px: { xs: 2, sm: 3 }, 
        mb: 2 
      }}>
        <Typography 
          variant={isSmallMobile ? "h6" : "h5"} 
          color="primary" 
          fontWeight="bold"
        >
          Paraksh
        </Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.text}
            component="button"
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{
              mx: { xs: 1, sm: 2 },
              borderRadius: 2,
              mb: 1,
              '&:hover': {
                backgroundColor: 'primary.light',
                color: 'primary.contrastText',
                '& .MuiListItemIcon-root': {
                  color: 'primary.contrastText',
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
            <ListItemText 
              primary={item.text} 
              primaryTypographyProps={{
                fontSize: { xs: '0.9rem', sm: '1rem' }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        <Container 
          maxWidth="xl" 
          sx={{ 
            px: { xs: 1, sm: 2, md: 3 },
            mx: 'auto'
          }}
        >
          <Toolbar 
            sx={{ 
              justifyContent: 'space-between',
              minHeight: { xs: 56, sm: 64, md: 70 },
              py: { xs: 0.5, sm: 1 }
            }}
          >
            {/* Logo */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
              onClick={() => navigate('/')}
            >
              <Box
                sx={{
                  width: { xs: 32, sm: 36, md: 40 },
                  height: { xs: 32, sm: 36, md: 40 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: { xs: 1, sm: 1.5, md: 2 },
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                }}
              >
                <Typography 
                  variant={isSmallMobile ? "body1" : "h6"} 
                  color="white" 
                  fontWeight="bold"
                  sx={{ fontSize: { xs: '0.875rem', sm: '1.25rem' } }}
                >
                  P
                </Typography>
              </Box>
              <Typography
                variant={isSmallMobile ? "h6" : isMobile ? "h5" : "h4"}
                color="primary"
                fontWeight="bold"
                sx={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: { xs: 'none', sm: 'block' },
                  fontSize: { xs: '1.125rem', sm: '1.5rem', md: '2.125rem' }
                }}
              >
                Paraksh
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: { md: 1, lg: 2, xl: 3 },
                flex: 1,
                justifyContent: 'center'
              }}>
                {navItems.map((item) => (
                  <Button
                    key={item.text}
                    color="inherit"
                    onClick={() => navigate(item.path)}
                    sx={{
                      color: 'text.primary',
                      fontWeight: 500,
                      fontSize: { md: '0.875rem', lg: '1rem' },
                      px: { md: 1.5, lg: 2 },
                      py: { md: 0.75, lg: 1 },
                      '&:hover': {
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        color: 'primary.main',
                      },
                    }}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            )}

            {/* Right Side Actions */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: { xs: 0.5, sm: 1, md: 1.5 },
              flexShrink: 0
            }}>
              {/* Notifications - Hide on very small screens */}
              {!isSmallMobile && (
                <IconButton
                  color="primary"
                  size={isMobile ? "small" : "medium"}
                  sx={{
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    },
                  }}
                >
                  <Badge badgeContent={3} color="error">
                    <NotificationsIcon fontSize={isMobile ? "small" : "medium"} />
                  </Badge>
                </IconButton>
              )}

              {/* Login Button */}
              <Button
                variant="outlined"
                color="primary"
                startIcon={!isSmallMobile ? <PersonIcon /> : null}
                onClick={() => navigate('/login')}
                size={isMobile ? "small" : "medium"}
                sx={{
                  borderWidth: 2,
                  fontWeight: 600,
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                  px: { xs: 1, sm: 1.5, md: 2 },
                  py: { xs: 0.5, sm: 0.75, md: 1 },
                  display: { xs: 'none', sm: 'flex' },
                  '&:hover': {
                    borderWidth: 2,
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                {isSmallMobile ? 'Login' : 'Login'}
              </Button>

              {/* Sign Up Button */}
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/signup')}
                size={isMobile ? "small" : "medium"}
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: '0.75rem', sm: '0.875rem', md: '0.875rem' },
                  px: { xs: 1, sm: 1.5, md: 2 },
                  py: { xs: 0.5, sm: 0.75, md: 1 },
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                {isSmallMobile ? 'Sign Up' : 'Sign Up'}
              </Button>

              {/* Mobile Menu Button */}
              {isMobile && (
                <IconButton
                  color="primary"
                  aria-label="open drawer"
                  edge="end"
                  onClick={handleDrawerToggle}
                  sx={{ ml: { xs: 0.5, sm: 1 } }}
                  size={isSmallMobile ? "small" : "medium"}
                >
                  <MenuIcon fontSize={isSmallMobile ? "small" : "medium"} />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: { xs: '100vw', sm: 280 },
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
