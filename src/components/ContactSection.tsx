'use client';

import * as React from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SendIcon from '@mui/icons-material/Send';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const contactCards = [
  {
    icon: <LocationOnIcon sx={{ color: '#F5A623', fontSize: 20 }} />,
    title: 'Visit Us',
    text: '1247 Construction Ave, Suite 400, New York, NY 10001',
  },
  {
    icon: <PhoneIcon sx={{ color: '#F5A623', fontSize: 20 }} />,
    title: 'Call Us',
    text: '+1 (555) 234-5678',
  },
  {
    icon: <EmailIcon sx={{ color: '#F5A623', fontSize: 20 }} />,
    title: 'Email Us',
    text: 'info@buildcraft.com',
  },
  {
    icon: <AccessTimeIcon sx={{ color: '#F5A623', fontSize: 20 }} />,
    title: 'Working Hours',
    text: 'Mon - Fri: 8:00 AM - 6:00 PM',
  },
];

const customFieldStyles = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: '#efeff2',
    borderRadius: '10px',
    fontSize: '0.9rem',
    color: '#333333',
    '& fieldset': { borderColor: '#e2e4e8' },
    '&:hover fieldset': { borderColor: '#F5A623' },
    '&.Mui-focused fieldset': { borderColor: '#F5A623', borderWidth: '1.5px' },
  },
  '& .MuiInputLabel-root': {
    color: '#888888',
    fontSize: '0.9rem',
    '&.Mui-focused': { color: '#F5A623' },
  },
};

export default function ContactSection() {
  const [service, setService] = React.useState('');
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const infoRef = React.useRef<HTMLDivElement>(null);
  const formRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      });

      tl.fromTo(
        headerRef.current ? (headerRef.current as HTMLElement).children : [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
        .fromTo(
          infoRef.current ? (infoRef.current as HTMLElement).children : [],
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          formRef.current,
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      id="contact"
      sx={{
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        py: { xs: 8, md: 14 },
        position: 'relative',
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: 1350 }}>
        {/* Section Header */}
        <Box ref={headerRef} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 6, md: 9 } }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              mb: 2,
            }}
          >
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                letterSpacing: '1.5px',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              get in touch
            </Typography>
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
          </Box>

          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontFamily: '"Playfair Display", var(--font-playfair), serif',
              fontWeight: 800,
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
              lineHeight: 1.15,
              color: '#0e1013',
              mb: 2.5,
            }}
          >
            Contact Us
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: '#6c757d',
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              lineHeight: 1.6,
            }}
          >
            Have a project in mind? We&apos;d love to hear from you. Send us a message and we&apos;ll respond within 24 hours.
          </Typography>
        </Box>

        {/* 2-Column Content Layout */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 6, md: 6, lg: 8 },
            alignItems: 'flex-start',
          }}
        >
          {/* Left Column: Info Cards */}
          <Box
            ref={infoRef}
            sx={{
              flex: '1 1 42%',
              width: '100%',
            }}
          >
            <Typography
              variant="h5"
              component="h3"
              sx={{
                fontWeight: 500,
                fontSize: { xs: '1.35rem', sm: '1.5rem' },
                color: '#0e1013',
                mb: 1.5,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Let&apos;s Start a Conversation
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#6c757d',
                fontSize: '0.925rem',
                lineHeight: 1.6,
                mb: 4,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Whether you&apos;re planning a new build or renovation, our team is here to help you every step of the way.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {contactCards.map((card, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    p: 2.5,
                    borderRadius: '12px',
                    backgroundColor: '#fffcf7',
                    border: '1px solid rgba(245, 166, 35, 0.15)',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.02)',
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '10px',
                      backgroundColor: 'rgba(245, 166, 35, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        color: '#0e1013',
                        fontFamily: '"Inter", sans-serif',
                        mb: 0.25,
                      }}
                    >
                      {card.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#6c757d',
                        fontSize: '0.85rem',
                        fontFamily: '"Inter", sans-serif',
                      }}
                    >
                      {card.text}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Column: Contact Form Box */}
          <Box
            ref={formRef}
            sx={{
              flex: '1 1 58%',
              width: '100%',
              backgroundColor: '#f5f6f8',
              borderRadius: '20px',
              p: { xs: 3, sm: 4, md: 5 },
              border: '1px solid #e9ecef',
            }}
          >
            <Box component="form" noValidate autoComplete="off">
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 2,
                  mb: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="First Name *"
                  variant="outlined"
                  sx={customFieldStyles}
                />
                <TextField
                  fullWidth
                  label="Last Name *"
                  variant="outlined"
                  sx={customFieldStyles}
                />
              </Box>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 2,
                  mb: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="Email Address *"
                  variant="outlined"
                  sx={customFieldStyles}
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  sx={customFieldStyles}
                />
              </Box>

{/* Service Selection Dropdown */}
<FormControl fullWidth sx={{ mb: 2, ...customFieldStyles }}>
  <InputLabel id="service-select-label">
    Service Interested In
  </InputLabel>
 <Select
  labelId="service-select-label"
  label="Service Interested In"
  value={service}
  onChange={(e) => setService(e.target.value)}
  MenuProps={{
    slotProps: {
      paper: {
        sx: {
          backgroundColor: '#ffffff',
          color: '#333333',
          mt: 0.5,
          borderRadius: '8px',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
          '& .MuiMenuItem-root': {
            fontSize: '0.9rem',
            fontFamily: '"Inter", sans-serif',
            backgroundColor: '#ffffff',
            transition: 'background-color 0.15s ease',
            '&:hover': {
              backgroundColor: '#f5f6f8',
            },
            '&.Mui-selected': {
              backgroundColor: '#fdf7ee',
              color: '#F5A623',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#fbeedb',
              },
            },
          },
        },
      },
    },
  }}
>
      <MenuItem value="residential">Residential Construction</MenuItem>
  <MenuItem value="commercial">Commercial Construction</MenuItem>
  <MenuItem value="renovation">Renovation & Remodeling</MenuItem>
  <MenuItem value="interior">Interior Design</MenuItem>
  <MenuItem value="architecture">Architecture & Planning</MenuItem>
  <MenuItem value="project-mgmt">Project Management</MenuItem>
</Select>
</FormControl>

              {/* Project Details Textarea */}
              <TextField
                fullWidth
                multiline
                rows={5}
                label="Project Details *"
                variant="outlined"
                sx={{ mb: 3, ...customFieldStyles }}
              />

              {/* Submit Button */}
              <Button
                fullWidth
                variant="contained"
                endIcon={<SendIcon sx={{ fontSize: 18 }} />}
                sx={{
                  backgroundColor: '#F5A623',
                  color: '#000000',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  py: 1.6,
                  borderRadius: '10px',
                  boxShadow: 'none',
                  fontFamily: '"Inter", sans-serif',
                  '&:hover': {
                    backgroundColor: '#e0951a',
                    boxShadow: 'none',
                  },
                }}
              >
                Send Message
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}