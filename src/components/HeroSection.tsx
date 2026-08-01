'use client';

import * as React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function HeroSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const badgeRef = React.useRef<HTMLDivElement>(null);
  const subtitleRef = React.useRef<HTMLParagraphElement>(null);
  const buttonsRef = React.useRef<HTMLDivElement>(null);
  const statsRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.3'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          statsRef.current ? (statsRef.current as HTMLElement).children : [],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
          '-=0.3'
        );
    },
    { scope: containerRef }
  );

  const stats = [
    { value: '850+', label: 'Projects Completed' },
    { value: '25+', label: 'Years Experience' },
    { value: '200+', label: 'Expert Team Members' },
    { value: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <Box className='logo-text' ref={containerRef} sx={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#090a0c', color: '#fff', overflow: 'hidden' }}>
      {/* Background Image / Overlay Container */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          fontFamily: '"Playfair Display", serif',
          // Placeholder image path - replace '/hero-bg.jpg' with your image file path in public directory
          backgroundImage: `linear-gradient(to bottom, rgba(12, 13, 15, 0.3) 0%, rgba(12, 13, 15, 0.85) 60%, #090a0c 100%), url('/assets/images/photo-1541976590-713941681591.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          zIndex: 1,
          
        }}
      />

      {/* Main Content Container */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pt: { xs: 16, md: 22 },
          pb: 6,
        }}
      >
        {/* Upper Hero Area */}
        <Box sx={{ maxWidth: { xs: '100%', md: '720px', lg: '800px' } }}>
          {/* Badge / Category Header */}
          <Box
            ref={badgeRef}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              mb: 2.5,
            }}
          >
            <Box sx={{ width: 32, height: 3, backgroundColor: '#F5A623' }} />
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                letterSpacing: '1.5px',
                fontSize: { xs: '0.75rem', sm: '0.85rem' },
                textTransform: 'uppercase',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              AWARD-WINNING CONSTRUCTION COMPANY
            </Typography>
          </Box>

          {/* Main Title Heading */}
          <Typography
            ref={titleRef}
            variant="h1"
            component="h1"
            sx={{
              fontFamily: '"Playfair Display", var(--font-playfair), serif',
              fontWeight: 800,
              fontSize: { xs: '2.5rem', sm: '3.75rem', md: '4.25rem' },
              lineHeight: { xs: 1.1, md: 1.08 },
              letterSpacing: '-1px',
              color: '#ffffff',
              mt: 10,
              mb:3
            }}
          >
            We Build{' '}
            <Box
              component="span"
              sx={{
                color: '#F5A623',
                textDecoration: 'underline',
                textDecorationColor: 'rgba(245, 166, 35, 0.4)',
                textUnderlineOffset: '8px',
                textDecorationThickness: '3px',
              }}
            >
              Your Vision
            </Box>{' '}
            <br />
            Into Reality
          </Typography>

          {/* Subtitle Paragraph */}
          <Typography
            ref={subtitleRef}
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.75)',
              fontSize: { xs: '1rem', sm: '1.15rem' },
              lineHeight: 1.6,
              maxWidth: '620px',
              mb: 4.5,
              fontWeight: 400,
            }}
          >
            From concept to completion, we deliver exceptional construction services backed by 25+ years of excellence, innovation, and unwavering commitment to quality.
          </Typography>

          {/* Call to Action Buttons */}
          <Stack
            ref={buttonsRef}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2.5}
            sx={{ mb: { xs: 8, md: 10 } }}
          >
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                backgroundColor: '#F5A623',
                color: '#000',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'none',
                px: 3.5,
                py: 1.6,
                borderRadius: '6px',
                boxShadow: '0px 8px 24px rgba(245, 166, 35, 0.35)',
                '&:hover': {
                  backgroundColor: '#e0951a',
                },
              }}
            >
              Start Your Project
            </Button>
            <Button
              variant="outlined"
              startIcon={
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PlayArrowIcon sx={{ fontSize: 16, color: '#F5A623' }} />
                </Box>
              }
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'none',
                px: 3.5,
                py: 1.6,
                borderRadius: '6px',
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                backdropFilter: 'blur(4px)',
                '&:hover': {
                  borderColor: '#F5A623',
                  backgroundColor: 'rgba(245, 166, 35, 0.08)',
                },
              }}
            >
              View Our Work
            </Button>
          </Stack>
        </Box>

        {/* Lower Statistics Bar */}
        <Box
          sx={{
            pt: 4,
            pb: 2,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Box
            ref={statsRef}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: { xs: 3, md: 4 },
            }}
          >
            {stats.map((stat, index) => (
              <Box key={index}>
                <Typography
                  variant="h2"
                  sx={{
                    color: '#F5A623',
                    fontWeight: 800,
                    fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
                    lineHeight: 1.1,
                    letterSpacing: '-1px',
                    mb: 0.5,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontWeight: 500,
                    fontSize: { xs: '0.85rem', sm: '0.95rem' },
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
