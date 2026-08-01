'use client';

import * as React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuOutlinedIcon from '@mui/icons-material/Menu';
import PhoneIcon from '@mui/icons-material/Phone';

const navItems = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  return (
   <AppBar
  position="fixed" // <-- Change from sticky to fixed
  color="transparent"
  elevation={0}
  sx={{
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1100, // Slightly higher than your service cards
    py: 1.5,
    backgroundColor: isScrolled ? '#000000' : 'transparent',
    borderBottom: isScrolled
      ? '1px solid rgba(255, 255, 255, 0.1)'
      : '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'background-color 0.3s ease, border-bottom 0.3s ease, box-shadow 0.3s ease',
    boxShadow: isScrolled ? '0px 4px 20px rgba(0, 0, 0, 0.5)' : 'none',
  }}
>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                backgroundColor: '#F5A623',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                color: '#000',
                fontSize: '1.25rem',
                letterSpacing: '-0.5px',
                fontFamily: '"Playfair Display", var(--font-playfair), serif',
              }}
            >
              BC
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 800,
                fontSize: '1.4rem',
                color: '#fff',
                letterSpacing: '-0.5px',
                fontFamily: '"Playfair Display", var(--font-playfair), serif',
              }}
            >
              Build<span style={{ color: '#F5A623', fontFamily: '"Playfair Display", var(--font-playfair), serif' }}>Craft</span>
            </Typography>
          </Box>

          {/* Desktop Navigation Links */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {navItems.map((item) => (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  sx={{
                    color: item.active ? '#F5A623' : 'rgba(255, 255, 255, 0.85)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: item.active ? 600 : 500,
                    position: 'relative',
                    py: 0.5,
                    transition: 'color 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      height: '2px',
                      backgroundColor: '#F5A623',
                      borderRadius: '1px',
                      transform: item.active ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: item.active ? 'left center' : 'right center',
                      transition: 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)',
                    },
                    '&:hover': {
                      color: '#F5A623',
                      '&::after': {
                        transform: 'scaleX(1)',
                        transformOrigin: 'left center',
                      },
                    },
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Box>
          )}

          {/* Contact info & CTA */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 3 } }}>
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(255, 255, 255, 0.85)' }}>
                <PhoneIcon sx={{ color: '#F5A623', fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontSize: '0.85rem', fontWeight: 500 }}>
                  +1 (555) 234-5678
                </Typography>
              </Box>
            )}

            <Button
              variant="contained"
              sx={{
                backgroundColor: '#F5A623',
                color: '#000',
                fontWeight: 500,
                fontSize: '1rem',
                textTransform: 'none',
                px: 2.5,
                py: 1,
                borderRadius: '6px',
                boxShadow: '0px 4px 14px rgba(245, 166, 35, 0.3)',
                '&:hover': {
                  backgroundColor: '#e0951a',
                },
              }}
            >
              Get a Quote
            </Button>

            {/* Mobile Hamburger */}
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ ml: 1, color: '#fff' }}
              >
                <MenuOutlinedIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              backgroundColor: '#121418',
              color: '#fff',
              px: 2,
              py: 3,
            },
          },
        }}
      >
        <List>
          {navItems.map((item) => (
            <ListItem disablePadding key={item.label}>
              <ListItemButton onClick={handleDrawerToggle} component="a" href={item.href}>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: {
                        color: item.active ? '#F5A623' : '#fff',
                        fontWeight: item.active ? 700 : 500,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(255, 255, 255, 0.85)', mb: 2 }}>
              <PhoneIcon sx={{ color: '#F5A623', fontSize: 18 }} />
              <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                +1 (555) 234-5678
              </Typography>
            </Box>
          </Box>
        </List>
      </Drawer>
    </AppBar>
  );
}