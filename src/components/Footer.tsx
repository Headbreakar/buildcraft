'use client';

import * as React from 'react';
import { Box, Container, Typography, TextField, IconButton } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'Residential Construction', href: '#services' },
  { label: 'Commercial Construction', href: '#services' },
  { label: 'Renovation & Remodeling', href: '#services' },
  { label: 'Interior Design', href: '#services' },
  { label: 'Architecture & Planning', href: '#services' },
  { label: 'Project Management', href: '#services' },
];

const socialIcons = [
  { icon: <FacebookIcon sx={{ fontSize: 18 }} />, href: '#' },
  { icon: <TwitterIcon sx={{ fontSize: 18 }} />, href: '#' },
  { icon: <InstagramIcon sx={{ fontSize: 18 }} />, href: '#' },
  { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, href: '#' },
  { icon: <YouTubeIcon sx={{ fontSize: 18 }} />, href: '#' },
];

export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#090a0c',
        color: '#ffffff',
        pt: { xs: 8, md: 10 },
        pb: 4,
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        fontFamily: '"Inter", sans-serif',
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: 1350 }}>
        {/* Top 4-Column Footer Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '1.9fr 0.85fr 1.1fr 1.55fr' },
            gap: { xs: 5, md: 7 },
            mb: { xs: 6, md: 8 },
          }}
        >
          {/* Column 1: Brand Info */}
          <Box>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5, cursor: 'pointer' }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#F5A623',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  color: '#000',
                  fontSize: '1.1rem',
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
                  fontSize: '1.3rem',
                  color: '#fff',
                  fontFamily: '"Playfair Display", var(--font-playfair), serif',
                }}
              >
                Build<span style={{ color: '#F5A623', fontFamily: '"Playfair Display", var(--font-playfair), serif' }}>Craft</span>
              </Typography>
            </Box>

            {/* Description */}
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                fontSize: '1.1rem',
                lineHeight: 1.65,
                maxWidth: 340,
                mb: 3,
              }}
            >
              Building excellence since 1999. We deliver premium construction services with unwavering commitment to quality, safety, and client satisfaction.
            </Typography>

            {/* Contact Details List */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>
                <LocationOnIcon sx={{ color: '#F5A623', fontSize: 18, mt: 0.2 }} />
                <Typography variant="body2" sx={{ fontSize: '1rem' }}>
                  1247 Construction Ave, Suite 400, New York, NY 10001
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>
                <PhoneIcon sx={{ color: '#F5A623', fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontSize: '1rem' }}>
                  +1 (555) 234-5678
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'rgba(255, 255, 255, 0.7)' }}>
                <EmailIcon sx={{ color: '#F5A623', fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontSize: '1rem' }}>
                  info@buildcraft.com
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Column 2: Quick Links */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                mb: 3,
              }}
            >
              QUICK LINKS
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
              {quickLinks.map((link) => (
                <Box
                  key={link.label}
                  component="a"
                  href={link.href}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleSmoothScroll(e, link.href)}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    transition: 'color 0.2s ease',
                    '&:hover': {
                      color: '#F5A623',
                    },
                  }}
                >
                  {link.label}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Column 3: Services */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                mb: 3,
              }}
            >
              SERVICES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
              {serviceLinks.map((link) => (
                <Box
                  key={link.label}
                  component="a"
                  href={link.href}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleSmoothScroll(e, link.href)}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    lineHeight: 1.4,
                    transition: 'color 0.2s ease',
                    '&:hover': {
                      color: '#F5A623',
                    },
                  }}
                >
                  {link.label}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Column 4: Newsletter */}
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                mb: 3,
              }}
            >
              NEWSLETTER
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                fontSize: '1.1rem',
                lineHeight: 1.6,
                mb: 2.5,
              }}
            >
              Subscribe to our newsletter for the latest updates on projects, industry insights, and exclusive offers.
            </Typography>

            {/* Newsletter Email Input with Amber Button */}
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Your email address"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    color: '#ffffff',
                    height: 48,
                    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                    '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.25)' },
                    '&.Mui-focused fieldset': { borderColor: '#F5A623' },
                  },
                  '& input::placeholder': { color: 'rgba(255, 255, 255, 0.4)', opacity: 1 },
                }}
              />
              <IconButton
                sx={{
                  backgroundColor: '#F5A623',
                  color: '#000000',
                  borderRadius: '8px',
                  width: 48,
                  height: 48,
                  '&:hover': {
                    backgroundColor: '#e0951a',
                  },
                }}
              >
                <ArrowForwardIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* Social Icons Row */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {socialIcons.map((item, idx) => (
                <Box
                  key={idx}
                  component="a"
                  href={item.href}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: 'rgba(255, 255, 255, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#F5A623',
                      borderColor: '#F5A623',
                      color: '#000000',
                    },
                  }}
                >
                  {item.icon}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Bottom Copyright & Legal Links Bar */}
        <Box
          sx={{
            pt: 4,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: '0.85rem',
            }}
          >
            &copy; 2026 BuildCraft Construction. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 3 }}>
            <Box
              component="a"
              href="#"
              sx={{
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                transition: 'color 0.2s ease',
                '&:hover': { color: '#F5A623' },
              }}
            >
              Privacy Policy
            </Box>
            <Box
              component="a"
              href="#"
              sx={{
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                transition: 'color 0.2s ease',
                '&:hover': { color: '#F5A623' },
              }}
            >
              Terms of Service
            </Box>
            <Box
              component="a"
              href="#"
              sx={{
                color: 'rgba(255, 255, 255, 0.5)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                transition: 'color 0.2s ease',
                '&:hover': { color: '#F5A623' },
              }}
            >
              Sitemap
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
