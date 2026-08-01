'use client';

import * as React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PhoneIcon from '@mui/icons-material/Phone';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CtaBannerSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const actionRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      tl.fromTo(
        contentRef.current ? (contentRef.current as HTMLElement).children : [],
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      ).fromTo(
        actionRef.current ? (actionRef.current as HTMLElement).children : [],
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out' },
        '-=0.4'
      );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      sx={{
        backgroundColor: '#0c0d0f',
        color: '#ffffff',
        py: { xs: 8, md: 10 },
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 4,
          }}
        >
          {/* Left Text Content */}
          <Box ref={contentRef} sx={{ maxWidth: { xs: '100%', md: '600px' } }}>
            {/* Tagline */}
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                letterSpacing: '1.5px',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                fontFamily: '"Inter", sans-serif',
                mb: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box component="span" sx={{ fontWeight: 300 }}>—</Box> START YOUR PROJECT TODAY
            </Typography>

            {/* Main Title Heading */}
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontFamily: '"Playfair Display", var(--font-playfair), serif',
                fontWeight: 800,
                fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
                lineHeight: 1.1,
                color: '#ffffff',
                mb: 2,
              }}
            >
              Ready to Build{' '}
              <Box component="span" sx={{ color: '#F5A623', display: 'block' }}>
                Something Extraordinary?
              </Box>
            </Typography>

            {/* Subtext Paragraph */}
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: { xs: '0.95rem', sm: '1.05rem' },
                lineHeight: 1.6,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Let&apos;s discuss your project and bring your vision to life. Our team is ready to deliver excellence.
            </Typography>
          </Box>

          {/* Right Action Buttons */}
          <Stack
            ref={actionRef}
            direction="column"
            spacing={2}
            sx={{
              width: { xs: '100%', sm: 'auto' },
              minWidth: { sm: 260 },
            }}
          >
            {/* Primary Action Button */}
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                backgroundColor: '#F5A623',
                color: '#000000',
                fontWeight: 700,
                fontSize: '0.95rem',
                textTransform: 'none',
                px: 3.5,
                py: 1.5,
                borderRadius: '8px',
                boxShadow: '0px 6px 20px rgba(245, 166, 35, 0.35)',
                fontFamily: '"Inter", sans-serif',
                '&:hover': {
                  backgroundColor: '#e0951a',
                },
              }}
            >
              Get Free Quote
            </Button>

            {/* Phone Outline Button */}
            <Button
              variant="outlined"
              startIcon={<PhoneIcon sx={{ color: '#ffffff', fontSize: 18 }} />}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'none',
                px: 3.5,
                py: 1.4,
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                fontFamily: '"Inter", sans-serif',
                '&:hover': {
                  borderColor: '#F5A623',
                  backgroundColor: 'rgba(245, 166, 35, 0.08)',
                },
              }}
            >
              +1 (555) 234-5678
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
